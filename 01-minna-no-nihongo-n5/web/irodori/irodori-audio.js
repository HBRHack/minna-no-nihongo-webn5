/* ============================================================================
 * Irodori A1 Audio & Dialog Roleplay Engine
 * ----------------------------------------------------------------------------
 * Standalone Web Speech API helper for Irodori A1 (Hiragana & Katakana).
 * Supports multi-voice speaker mapping, subtle pitch fallback for single-voice
 * devices, cancelable sequential dialog queues, and roleplay turn pausing.
 * ============================================================================ */
(function (root) {
  "use strict";

  var DIALOG_PAUSE_MS = 420;
  var ROLEPLAY_WAIT_MS = 2200;
  var STOP_LABEL = "\u23f9 Stop";
  var PITCH_VARIATIONS = [1.0, 0.94, 1.07];
  var FURIGANA_PAIR_RE = /([0-9\uff10-\uff19,]*[\u4e00-\u9faf\u3005\u30f6]+)\[([\u3040-\u309f\u30a0-\u30ff\u30fc]+)\]/g;
  var JA_LANG_RE = /^ja(?:[-_]|$)/i;
  var JA_JP_RE = /^ja[-_]jp$/i;

  var playing = false;
  var dialogActive = false;
  var activeBtn = null;
  var activeUtterance = null;
  var safetyTimer = null;
  var queueTimer = null;
  var activeSessionId = 0;
  var activeDialogId = 0;
  var activeLineCancel = null;
  var activeDialogCancel = null;

  function getShared() {
    return root && root.MNN_SHARED ? root.MNN_SHARED : null;
  }

  function getSpeechSynthesis() {
    try {
      if (root && root.speechSynthesis) {
        return root.speechSynthesis;
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  function getUtteranceCtor() {
    try {
      if (root && typeof root.SpeechSynthesisUtterance === "function") {
        return root.SpeechSynthesisUtterance;
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  function clampRate(rate) {
    var num = Number(rate);
    if (!Number.isFinite(num) || num <= 0) {
      return 1.0;
    }
    return Math.min(1.5, Math.max(0.55, num));
  }

  function normalizeSpeakerIndex(speakerIndex) {
    var num = Number(speakerIndex);
    if (!Number.isFinite(num) || num < 0) {
      return 0;
    }
    return Math.floor(num);
  }

  function fallbackFilterJapaneseVoices(voices) {
    var arr = Array.isArray(voices) ? voices : [];
    var matched = arr.filter(function (v) {
      return v && JA_LANG_RE.test(String(v.lang || ""));
    });
    return matched.sort(function (a, b) {
      var aStrict = JA_JP_RE.test(String(a.lang || "")) ? 0 : 1;
      var bStrict = JA_JP_RE.test(String(b.lang || "")) ? 0 : 1;
      return aStrict - bStrict;
    });
  }

  function fallbackCleanJpSpeech(raw) {
    return String(raw || "")
      .replace(FURIGANA_PAIR_RE, "$2")
      .replace(/(?:^|\n)\s*[AB\uff21\uff22]\s*[:\uff1a]\s*/g, "\n")
      .replace(/\r?\n+/g, "\u3001")
      .replace(/\uff08[\u3000\s]*\uff09/g, "")
      .replace(/\([^)]*\)/g, "")
      .replace(/\uff08[^\uff09]*\uff09/g, "")
      .replace(/\uff3b[^\uff3d]*\uff3d/g, "")
      .replace(/[\u300c\u300d]/g, "")
      .replace(/\u2194/g, "\u3001")
      .replace(/\//g, "\u3001")
      .replace(/\u30fb/g, "\u3001")
      .replace(/\s+/g, " ")
      .replace(/^[\s\u3001]+|[\s\u3001]+$/g, "")
      .trim();
  }

  function cleanSpeechText(raw) {
    var shared = getShared();
    if (shared && typeof shared.cleanJpSpeech === "function") {
      return String(shared.cleanJpSpeech(raw) || "").trim();
    }
    return fallbackCleanJpSpeech(raw);
  }

  function calcSafetyTimeoutMs(text, rate) {
    var shared = getShared();
    if (shared && typeof shared.calcN5SpeechSafetyTimeoutMs === "function") {
      return shared.calcN5SpeechSafetyTimeoutMs(text, rate);
    }
    var len = String(text || "").length;
    var safeRate = Math.max(0.55, Number(rate) || 1.0);
    return Math.min(18000, Math.max(4500, Math.round((len * 220) / safeRate + 2500)));
  }

  function clearSafetyTimer() {
    if (safetyTimer !== null) {
      clearTimeout(safetyTimer);
      safetyTimer = null;
    }
  }

  function clearQueueTimer() {
    if (queueTimer !== null) {
      clearTimeout(queueTimer);
      queueTimer = null;
    }
  }

  function setButtonPlaying(btn) {
    if (!btn) {
      return;
    }
    if (btn.dataset) {
      if (!btn.dataset.idleLabel) {
        btn.dataset.idleLabel = btn.textContent || "";
      }
    }
    if (btn.classList && typeof btn.classList.add === "function") {
      btn.classList.add("is-playing");
    }
    if (typeof btn.setAttribute === "function") {
      btn.setAttribute("aria-pressed", "true");
    }
    btn.textContent = STOP_LABEL;
  }

  function resetButtonState(btn) {
    if (!btn) {
      return;
    }
    if (btn.classList && typeof btn.classList.remove === "function") {
      btn.classList.remove("is-playing");
    }
    if (btn.dataset && typeof btn.dataset.idleLabel === "string") {
      btn.textContent = btn.dataset.idleLabel;
    }
    if (typeof btn.setAttribute === "function") {
      btn.setAttribute("aria-pressed", "false");
    }
  }

  function safeCall(fn, arg1, arg2) {
    if (typeof fn !== "function") {
      return;
    }
    try {
      fn(arg1, arg2);
    } catch (err) {
      /* Ignore consumer callback errors to keep audio state consistent. */
    }
  }

  function detachUtterance(utter) {
    if (!utter) {
      return;
    }
    try {
      utter.onend = null;
      utter.onerror = null;
    } catch (err) {
      /* Ignore readonly utterance errors. */
    }
  }

  function cancelSynth() {
    var synth = getSpeechSynthesis();
    if (synth && typeof synth.cancel === "function") {
      try {
        synth.cancel();
      } catch (err) {
        /* Ignore browser cancel exceptions. */
      }
    }
  }

  function getVoices() {
    var synth = getSpeechSynthesis();
    if (!synth || typeof synth.getVoices !== "function") {
      return [];
    }
    var rawVoices = [];
    try {
      rawVoices = synth.getVoices() || [];
    } catch (err) {
      return [];
    }
    var shared = getShared();
    if (shared && typeof shared.filterJapaneseVoices === "function") {
      return shared.filterJapaneseVoices(rawVoices);
    }
    return fallbackFilterJapaneseVoices(rawVoices);
  }

  function resolveVoiceForSpeaker(speakerIndex, rate) {
    var idx = normalizeSpeakerIndex(speakerIndex);
    var safeRate = clampRate(rate);
    var jaVoices = getVoices();
    var voice = null;
    var pitch = 1.0;

    if (jaVoices.length > 1) {
      voice = jaVoices[idx % jaVoices.length] || null;
      pitch = 1.0;
    } else {
      voice = jaVoices[0] || null;
      pitch = PITCH_VARIATIONS[idx % PITCH_VARIATIONS.length];
    }

    return {
      voice: voice,
      rate: safeRate,
      pitch: pitch,
      lang: "ja-JP"
    };
  }

  function isPlaying() {
    return Boolean(playing || dialogActive);
  }

  function stop() {
    var wasActive = isPlaying() || activeBtn !== null || safetyTimer !== null || queueTimer !== null;

    activeSessionId += 1;
    activeDialogId += 1;

    clearSafetyTimer();
    clearQueueTimer();

    var pendingDialogCancel = activeDialogCancel;
    var pendingLineCancel = activeLineCancel;
    activeDialogCancel = null;
    activeLineCancel = null;

    if (activeUtterance) {
      detachUtterance(activeUtterance);
      activeUtterance = null;
    }

    cancelSynth();

    if (activeBtn) {
      resetButtonState(activeBtn);
      activeBtn = null;
    }

    playing = false;
    dialogActive = false;

    if (pendingDialogCancel) {
      safeCall(pendingDialogCancel);
    } else if (pendingLineCancel) {
      safeCall(pendingLineCancel);
    }

    return wasActive;
  }

  function startUtterance(rawText, opts, isDialogStep) {
    var options = opts || {};
    var onEnd = typeof options.onEnd === "function" ? options.onEnd : null;
    var btnEl = options.btnEl || null;
    var cleaned = cleanSpeechText(rawText);

    if (!cleaned) {
      if (!isDialogStep) {
        playing = false;
      }
      safeCall(onEnd, { cancelled: false, skipped: true, reason: "empty" });
      return false;
    }

    var synth = getSpeechSynthesis();
    var UtteranceCtor = getUtteranceCtor();
    if (!synth || typeof synth.speak !== "function" || !UtteranceCtor) {
      if (!isDialogStep) {
        playing = false;
        if (btnEl) {
          resetButtonState(btnEl);
        }
      }
      safeCall(onEnd, { cancelled: false, unsupported: true });
      return false;
    }

    var cfg = resolveVoiceForSpeaker(options.speakerIndex, options.rate);
    var mySessionId = ++activeSessionId;
    var done = false;

    function finish(meta) {
      if (done) {
        return;
      }
      done = true;

      if (mySessionId === activeSessionId) {
        clearSafetyTimer();
        if (activeUtterance) {
          detachUtterance(activeUtterance);
          activeUtterance = null;
        }
        activeLineCancel = null;
        if (!isDialogStep) {
          playing = false;
          if (activeBtn) {
            resetButtonState(activeBtn);
            activeBtn = null;
          }
        }
      }

      safeCall(onEnd, meta || { cancelled: false });
    }

    if (!isDialogStep) {
      playing = true;
      activeBtn = btnEl;
      if (btnEl) {
        setButtonPlaying(btnEl);
      }
      activeLineCancel = function () {
        finish({ cancelled: true });
      };
    }

    var utter = null;
    try {
      utter = new UtteranceCtor(cleaned);
    } catch (err) {
      finish({ cancelled: false, error: true });
      return false;
    }

    utter.lang = cfg.lang;
    utter.rate = cfg.rate;
    utter.pitch = cfg.pitch;
    if (cfg.voice) {
      utter.voice = cfg.voice;
    }

    activeUtterance = utter;

    utter.onend = function () {
      if (mySessionId !== activeSessionId) {
        return;
      }
      finish({ cancelled: false });
    };

    utter.onerror = function () {
      if (mySessionId !== activeSessionId) {
        return;
      }
      finish({ cancelled: false, error: true });
    };

    var timeoutMs = calcSafetyTimeoutMs(cleaned, cfg.rate);
    clearSafetyTimer();
    safetyTimer = setTimeout(function () {
      if (mySessionId !== activeSessionId) {
        return;
      }
      safetyTimer = null;
      if (activeUtterance) {
        detachUtterance(activeUtterance);
        activeUtterance = null;
      }
      cancelSynth();
      finish({ cancelled: false, timedOut: true });
    }, timeoutMs);

    try {
      synth.speak(utter);
    } catch (err) {
      finish({ cancelled: false, error: true });
      return false;
    }

    return true;
  }

  function speakLine(rawText, opts) {
    var options = opts || {};
    var btnEl = options.btnEl || null;
    var wasSameBtn = Boolean(btnEl && activeBtn && activeBtn === btnEl && isPlaying());

    stop();

    if (wasSameBtn && !options.forcePlay) {
      return false;
    }

    return startUtterance(rawText, options, false);
  }

  function playDialog(lines, opts) {
    var options = opts || {};
    var btnEl = options.btnEl || null;
    var wasSameBtn = Boolean(btnEl && activeBtn && activeBtn === btnEl && isPlaying());

    stop();

    if (wasSameBtn && !options.forcePlay) {
      return false;
    }

    var list = Array.isArray(lines) ? lines : [];
    var onDone = typeof options.onDone === "function" ? options.onDone : null;
    var onLineStart = typeof options.onLineStart === "function" ? options.onLineStart : null;
    var skipSpeaker = typeof options.skipSpeaker === "string" ? options.skipSpeaker : "";
    var safeRate = clampRate(options.rate);

    if (list.length === 0) {
      safeCall(onDone, { cancelled: false, totalLines: 0 });
      return false;
    }

    var speakerMap = Object.create(null);
    var nextSpeakerIdx = 0;
    for (var i = 0; i < list.length; i += 1) {
      var spkName = String((list[i] && list[i].speaker) || "");
      if (!(spkName in speakerMap)) {
        speakerMap[spkName] = nextSpeakerIdx;
        nextSpeakerIdx += 1;
      }
    }

    var myDialogId = ++activeDialogId;
    var finished = false;

    dialogActive = true;
    playing = true;
    activeBtn = btnEl;
    if (btnEl) {
      setButtonPlaying(btnEl);
    }

    function finishDialog(result) {
      if (finished) {
        return;
      }
      finished = true;

      if (myDialogId === activeDialogId) {
        clearQueueTimer();
        clearSafetyTimer();
        if (activeUtterance) {
          detachUtterance(activeUtterance);
          activeUtterance = null;
        }
        activeDialogCancel = null;
        dialogActive = false;
        playing = false;
        if (activeBtn) {
          resetButtonState(activeBtn);
          activeBtn = null;
        }
      }

      safeCall(onDone, result || { cancelled: false });
    }

    activeDialogCancel = function () {
      finishDialog({ cancelled: true });
    };

    function scheduleNext(nextIdx, delayMs) {
      if (myDialogId !== activeDialogId || finished) {
        return;
      }
      clearQueueTimer();
      queueTimer = setTimeout(function () {
        queueTimer = null;
        if (myDialogId !== activeDialogId || finished) {
          return;
        }
        runLine(nextIdx);
      }, delayMs);
    }

    function runLine(idx) {
      if (myDialogId !== activeDialogId || finished) {
        return;
      }
      if (idx >= list.length) {
        finishDialog({ cancelled: false, totalLines: list.length });
        return;
      }

      var line = list[idx] || {};
      var speaker = String(line.speaker || "");
      var text = String(line.text || "");
      var spkIdx = speaker in speakerMap ? speakerMap[speaker] : 0;
      var isUserTurn = Boolean(skipSpeaker && speaker === skipSpeaker);

      safeCall(onLineStart, idx, {
        isUserTurn: isUserTurn,
        speaker: speaker
      });

      if (myDialogId !== activeDialogId || finished) {
        return;
      }

      if (isUserTurn) {
        scheduleNext(idx + 1, ROLEPLAY_WAIT_MS);
        return;
      }

      startUtterance(
        text,
        {
          speakerIndex: spkIdx,
          rate: safeRate,
          onEnd: function (meta) {
            if (myDialogId !== activeDialogId || finished) {
              return;
            }
            if (meta && meta.cancelled) {
              finishDialog({ cancelled: true });
              return;
            }
            if (idx + 1 >= list.length) {
              finishDialog({ cancelled: false, totalLines: list.length });
              return;
            }
            scheduleNext(idx + 1, DIALOG_PAUSE_MS);
          }
        },
        true
      );
    }

    runLine(0);
    return true;
  }

  root.MNN_IRODORI_AUDIO = {
    getVoices: getVoices,
    resolveVoiceForSpeaker: resolveVoiceForSpeaker,
    speakLine: speakLine,
    playDialog: playDialog,
    stop: stop,
    isPlaying: isPlaying
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.MNN_IRODORI_AUDIO;
  }
})(typeof window !== "undefined" ? window : globalThis);
