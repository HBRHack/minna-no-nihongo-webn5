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
  var MALE_VOICE_RE = /keita|ichiro|otoya|takumi|daichi|naoki|kenji|\bmale\b|ja-jp-x-jab|ja-jp-x-jad|\bjab\b|\bjad\b/i;
  var FEMALE_VOICE_RE = /nanami|haruka|ayumi|kyoko|mizuki|kaho|mayu|o-ren|\bfemale\b|ja-jp-x-jac|ja-jp-x-htm|\bjac\b|\bhtm\b/i;
  var GOOGLE_FEMALE_DEFAULT_RE = /google\s*(?:\u65e5\u672c\u8a9e|japanese)/i;
  var CLOUD_VOICE_RE = /online|natural|google/i;

  var FIXED_MALE_SPEAKERS = {
    Raka: true,
    Kenji: true,
    Bima: true,
    Arif: true,
    Fajar: true
  };
  var FIXED_FEMALE_SPEAKERS = {
    Yuki: true,
    Miki: true,
    Dina: true,
    Rina: true,
    Hana: true,
    Nadia: true,
    Yuka: true,
    Sato: true,
    Resepsionis: true
  };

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

  function getVoiceKey(v) {
    return v ? String(v.voiceURI || v.name || "") : "";
  }

  function isCloudNeuralVoice(v) {
    if (!v) return false;
    if (v.localService === false) return true;
    var vTag = String((v.name || "") + " " + (v.voiceURI || ""));
    return CLOUD_VOICE_RE.test(vTag);
  }

  function buildDialogSpeakerMap(lines) {
    var list = Array.isArray(lines) ? lines : [];
    var unique = [];
    var explicitGender = Object.create(null);
    for (var i = 0; i < list.length; i += 1) {
      var item = list[i] || {};
      var spk = String(item.speaker || "").trim();
      if (!spk) continue;
      if (unique.indexOf(spk) < 0) unique.push(spk);
      if ((item.gender === "male" || item.gender === "female") && !(spk in explicitGender)) {
        explicitGender[spk] = item.gender;
      }
    }

    var genderOf = Object.create(null);
    var hasMale = false;
    var hasFemale = false;

    for (var j = 0; j < unique.length; j += 1) {
      var s = unique[j];
      if (s in explicitGender) {
        genderOf[s] = explicitGender[s];
      } else if (FIXED_MALE_SPEAKERS[s]) {
        genderOf[s] = "male";
      } else if (FIXED_FEMALE_SPEAKERS[s]) {
        genderOf[s] = "female";
      }
      if (genderOf[s] === "male") hasMale = true;
      if (genderOf[s] === "female") hasFemale = true;
    }

    for (var k = 0; k < unique.length; k += 1) {
      var name = unique[k];
      if (name in genderOf) continue;
      if (hasMale && !hasFemale) {
        genderOf[name] = "female";
        hasFemale = true;
      } else if (hasFemale && !hasMale) {
        genderOf[name] = "male";
        hasMale = true;
      } else {
        genderOf[name] = k % 2 === 0 ? "male" : "female";
      }
    }

    var maleSlot = 0;
    var femaleSlot = 0;
    var result = Object.create(null);
    for (var m = 0; m < unique.length; m += 1) {
      var sp = unique[m];
      var g = genderOf[sp] === "female" ? "female" : "male";
      var slot = g === "male" ? maleSlot++ : femaleSlot++;
      result[sp] = { gender: g, slot: slot, index: m };
    }
    return result;
  }

  function applyGenderPitchRate(voice, effectiveGender, slot, baseRate, tier, forcedSingleFallback, allowAutoPitchFix) {
    var vTag = String(((voice && voice.name) || "") + " " + ((voice && voice.voiceURI) || ""));
    var isFemaleSoundingMale = Boolean(
      allowAutoPitchFix &&
      effectiveGender === "male" &&
      voice &&
      !MALE_VOICE_RE.test(vTag) &&
      (FEMALE_VOICE_RE.test(vTag) || GOOGLE_FEMALE_DEFAULT_RE.test(vTag))
    );

    if (forcedSingleFallback || isFemaleSoundingMale) {
      if (effectiveGender === "male") {
        var mPitch = slot > 0 ? 0.72 : 0.85;
        var mRate = Number(clampRate(baseRate * (slot > 0 ? 0.88 : 0.95)).toFixed(2));
        return {
          voice: voice || null,
          pitch: mPitch,
          rate: mRate,
          lang: "ja-JP",
          tier: tier,
          gender: effectiveGender,
          label: voice ? (voice.name + " (Pitch " + mPitch + " \u00b7 " + mRate + "\u00d7)") : ("Fallback Pria (Pitch " + mPitch + ")")
        };
      }
      if (effectiveGender === "female") {
        var fPitch = slot > 0 ? 1.24 : 1.12;
        var fRate = Number(clampRate(baseRate * (slot > 0 ? 1.06 : 1.0)).toFixed(2));
        return {
          voice: voice || null,
          pitch: fPitch,
          rate: fRate,
          lang: "ja-JP",
          tier: tier,
          gender: effectiveGender,
          label: voice ? (voice.name + " (Pitch " + fPitch + " \u00b7 " + fRate + "\u00d7)") : ("Fallback Wanita (Pitch " + fPitch + ")")
        };
      }
    }

    if (slot > 0 && effectiveGender === "male") {
      var mSlotRate = Number(clampRate(baseRate * 0.88).toFixed(2));
      return {
        voice: voice || null,
        pitch: 0.82,
        rate: mSlotRate,
        lang: "ja-JP",
        tier: tier,
        gender: effectiveGender,
        label: voice ? (voice.name + " (Pitch 0.82 \u00b7 " + mSlotRate + "\u00d7)") : ("Pria #" + (slot + 1))
      };
    }

    if (slot > 0 && effectiveGender === "female") {
      var fSlotRate = Number(clampRate(baseRate * 0.88).toFixed(2));
      return {
        voice: voice || null,
        pitch: 1.16,
        rate: fSlotRate,
        lang: "ja-JP",
        tier: tier,
        gender: effectiveGender,
        label: voice ? (voice.name + " (Pitch 1.16 \u00b7 " + fSlotRate + "\u00d7)") : ("Wanita #" + (slot + 1))
      };
    }

    var normalRate = Number(clampRate(baseRate).toFixed(2));
    return {
      voice: voice || null,
      pitch: 1.0,
      rate: normalRate,
      lang: "ja-JP",
      tier: tier,
      gender: effectiveGender,
      label: (voice && voice.name) || "Default ja-JP"
    };
  }

  function resolveVoiceForGender(gender, opts) {
    var options = opts || {};
    var baseRate = clampRate(options.rate);
    var slot = normalizeSpeakerIndex(options.slot);
    var normGender = gender === "male" || gender === "female" ? gender : "neutral";
    var swap = Boolean(options.voiceSwapGender);
    var effectiveGender = normGender === "neutral"
      ? "neutral"
      : (swap ? (normGender === "male" ? "female" : "male") : normGender);

    var jpVoices = getVoices();
    var tagOf = function (v) {
      return String(((v && v.name) || "") + " " + ((v && v.voiceURI) || ""));
    };

    var manualURI = effectiveGender === "male"
      ? String(options.voiceMaleURI || "")
      : effectiveGender === "female"
        ? String(options.voiceFemaleURI || "")
        : "";
    if (manualURI) {
      for (var i = 0; i < jpVoices.length; i += 1) {
        if (getVoiceKey(jpVoices[i]) === manualURI) {
          return applyGenderPitchRate(jpVoices[i], effectiveGender, slot, baseRate, 1, false, false);
        }
      }
    }

    var malePool = jpVoices.filter(function (v) { return MALE_VOICE_RE.test(tagOf(v)); });
    var femalePool = jpVoices.filter(function (v) { return FEMALE_VOICE_RE.test(tagOf(v)); });
    var googleFemale = jpVoices.find(function (v) { return GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v)); }) || null;

    // Prioritas 1: deteksi label suara pria vs wanita
    if (effectiveGender === "male" && malePool.length > 0) {
      var chosenM = malePool[slot % malePool.length];
      var splitM = malePool.length === 1 ? slot : (slot >= malePool.length ? slot : 0);
      return applyGenderPitchRate(chosenM, "male", splitM, baseRate, 1, false, true);
    }
    if (effectiveGender === "female" && femalePool.length > 0) {
      var chosenF = femalePool[slot % femalePool.length];
      var splitF = femalePool.length === 1 ? slot : (slot >= femalePool.length ? slot : 0);
      return applyGenderPitchRate(chosenF, "female", splitF, baseRate, 1, false, true);
    }

    // Prioritas 2: 2+ suara ja-JP -> pasangkan suara berbeda
    if (jpVoices.length >= 2 && (effectiveGender === "male" || effectiveGender === "female")) {
      var vMale = malePool[0] || null;
      var vFemale = femalePool[0] || (!vMale || googleFemale !== vMale ? googleFemale : null) || null;
      if (!vMale) {
        vMale = jpVoices.find(function (v) { return v !== vFemale && !GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v)); })
          || jpVoices.find(function (v) { return v !== vFemale; })
          || jpVoices[0];
      }
      if (!vFemale || vFemale === vMale) {
        vFemale = jpVoices.find(function (v) { return v !== vMale; }) || jpVoices[1];
      }
      var picked = effectiveGender === "male" ? vMale : vFemale;
      return applyGenderPitchRate(picked, effectiveGender, slot, baseRate, 2, false, true);
    }

    // Prioritas 3: fallback 1 suara via pitch & tempo
    var single = jpVoices[0] || null;
    if (effectiveGender === "male" || effectiveGender === "female") {
      return applyGenderPitchRate(single, effectiveGender, slot, baseRate, 3, true, true);
    }
    return {
      voice: single,
      pitch: 1.0,
      rate: baseRate,
      lang: "ja-JP",
      tier: single ? 1 : 3,
      gender: "neutral",
      label: (single && single.name) || "Default ja-JP"
    };
  }

  function describeVoiceStatus(voicePrefs) {
    var prefs = voicePrefs || {};
    var jpVoices = getVoices();
    var m0 = resolveVoiceForGender("male", { slot: 0, rate: prefs.rate || 1.0, voiceMaleURI: prefs.voiceMaleURI, voiceFemaleURI: prefs.voiceFemaleURI, voiceSwapGender: prefs.voiceSwapGender });
    var m1 = resolveVoiceForGender("male", { slot: 1, rate: prefs.rate || 1.0, voiceMaleURI: prefs.voiceMaleURI, voiceFemaleURI: prefs.voiceFemaleURI, voiceSwapGender: prefs.voiceSwapGender });
    var f0 = resolveVoiceForGender("female", { slot: 0, rate: prefs.rate || 1.0, voiceMaleURI: prefs.voiceMaleURI, voiceFemaleURI: prefs.voiceFemaleURI, voiceSwapGender: prefs.voiceSwapGender });
    var swapTag = prefs.voiceSwapGender ? " [Mode Tukar \u2642\u2194\u2640 Aktif]" : "";
    if (jpVoices.length === 0) {
      return "\u26a0\ufe0f Suara ja-JP belum terdeteksi; pembeda pitch aktif (\u2642 pitch 0.85 \u00b7 \u2642 #2 pitch 0.72 \u00b7 \u2640 pitch 1.12)" + swapTag + ".";
    }
    var cloudNote = (isCloudNeuralVoice(m0.voice) || isCloudNeuralVoice(f0.voice))
      ? " \u00b7 Neural/Online: pembeda multi-tokoh lewat tempo & pitch"
      : "";
    var secondMale = (m1.pitch !== m0.pitch || m1.rate !== m0.rate || getVoiceKey(m1.voice) !== getVoiceKey(m0.voice))
      ? (" \u00b7 \u2642 #2: " + m1.label)
      : "";
    return "\u2713 " + jpVoices.length + " suara ja-JP" + swapTag + " \u00b7 \u2642 Pria: [P" + m0.tier + "] " + m0.label + secondMale + " \u00b7 \u2640 Wanita: [P" + f0.tier + "] " + f0.label + cloudNote;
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

    var vp = options.voicePrefs || {};
    var cfg = (options.gender === "male" || options.gender === "female")
      ? resolveVoiceForGender(options.gender, {
          slot: options.slot !== undefined ? options.slot : options.speakerIndex,
          rate: options.rate,
          voiceMaleURI: options.voiceMaleURI || vp.voiceMaleURI || "",
          voiceFemaleURI: options.voiceFemaleURI || vp.voiceFemaleURI || "",
          voiceSwapGender: Boolean(options.voiceSwapGender || vp.voiceSwapGender)
        })
      : resolveVoiceForSpeaker(options.speakerIndex, options.rate);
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

    var speakerInfoMap = buildDialogSpeakerMap(list);
    var vp = options.voicePrefs || {};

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
      var spkInfo = speakerInfoMap[speaker] || { gender: line.gender === "female" ? "female" : "male", slot: 0, index: 0 };
      var isUserTurn = Boolean(skipSpeaker && speaker === skipSpeaker);

      safeCall(onLineStart, idx, {
        isUserTurn: isUserTurn,
        speaker: speaker,
        gender: spkInfo.gender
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
          speakerIndex: spkInfo.index,
          gender: spkInfo.gender,
          slot: spkInfo.slot,
          rate: safeRate,
          voicePrefs: vp,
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
    getVoiceKey: getVoiceKey,
    buildDialogSpeakerMap: buildDialogSpeakerMap,
    resolveVoiceForGender: resolveVoiceForGender,
    describeVoiceStatus: describeVoiceStatus,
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
