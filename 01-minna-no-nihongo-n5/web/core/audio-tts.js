/**
 * Modul Core Audio TTS Jepang ja-JP (Zero-Build Native ES Module)
 * Diekstrak dari web/app.js (Fase 6):
 * - Pemilihan voice ja-JP, voice router, tempo/pitch slot peran
 * - Watchdog startup & safety timeout Web Speech API
 * - stopKaiwaPlayback, speakJapanese, & shared state kaiwaPlayback
 *
 * Pola arsitektur: Context Injection (0 circular import ke app.js).
 */
export function createAudioTts(ctx) {
  const {
    N5_AUDIO_STARTUP_WATCHDOG_MS,
    filterJapaneseVoices,
    assessN5AudioSupport,
    esc,
    hasJapaneseText,
    cleanJpSpeech
  } = window.MNN_SHARED || {};

  const { state } = ctx;
  const { getChapter } = ctx.data;
  const {
    renderChapterKaiwa,
    renderChapterDokkai,
    renderChapterChoukai,
    renderKaiwaCasualView,
    openProfileModal
  } = ctx.ui;

  // ===== JAPANESE AUDIO (WEB SPEECH API ja-JP) =====
  function ttsBtnHtml(jpText, extraCls, gender, roleSlot, roleTempo) {
    const cleaned = cleanJpSpeech(jpText);
    if (!cleaned || !hasJapaneseText(cleaned)) return "";
    const gAttr = gender ? ` data-speak-gender="${esc(gender)}"` : "";
    const sAttr = Number.isFinite(Number(roleSlot)) && Number(roleSlot) >= 0 ? ` data-speak-slot="${Number(roleSlot)}"` : "";
    const tAttr = roleTempo !== undefined && roleTempo !== null && roleTempo !== "" ? ` data-speak-tempo="${esc(String(roleTempo))}"` : "";
    return `<button type="button" class="tts-btn ${extraCls || ""}" data-speak="${esc(cleaned)}"${gAttr}${sAttr}${tAttr} aria-label="Dengarkan audio Jepang" title="Putar pelafalan Jepang (🔊)">🔊</button>`;
  }

  const MALE_VOICE_RE = /keita|ichiro|otoya|takumi|daichi|naoki|kenji|\bmale\b|ja-jp-x-jab|ja-jp-x-jad|\bjab\b|\bjad\b/i;
  const FEMALE_VOICE_RE = /nanami|haruka|ayumi|kyoko|mizuki|kaho|mayu|o-ren|\bfemale\b|ja-jp-x-jac|ja-jp-x-htm|\bjac\b|\bhtm\b/i;
  const GOOGLE_FEMALE_DEFAULT_RE = /google\s*(?:日本語|japanese)/i;
  const CLOUD_VOICE_RE = /online|natural|google/i;
  const KAIWA_TEMPO_FACTORS = {
    berwibawa: 0.76,
    tenang: 0.80,
    normal: 1.0,
    lincah: 1.15
  };
  const FEMALE_TEMPO_FACTORS = {
    berwibawa: 0.74,
    tenang: 0.74,
    normal: 1.0,
    lincah: 1.18
  };

  function resolveTempoFactor(roleTempo, slot, singleVoiceShared, effectiveGender) {
    if (typeof roleTempo === "number" && Number.isFinite(roleTempo)) {
      return Math.min(1.35, Math.max(0.65, roleTempo));
    }
    if (typeof roleTempo === "string" && roleTempo.trim()) {
      const key = roleTempo.trim().toLowerCase();
      const map = effectiveGender === "female" ? FEMALE_TEMPO_FACTORS : KAIWA_TEMPO_FACTORS;
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        return map[key];
      }
      const parsed = Number(key);
      if (Number.isFinite(parsed) && parsed > 0) {
        return Math.min(1.35, Math.max(0.65, parsed));
      }
    }
    if (singleVoiceShared && slot > 0) {
      return slot === 1 ? 0.86 : 1.10;
    }
    return 1.0;
  }

  function isCloudNeuralVoice(v) {
    if (!v) return false;
    if (v.localService === false) return true;
    const vTag = `${v.name || ""} ${v.voiceURI || ""}`;
    return CLOUD_VOICE_RE.test(vTag);
  }

  function voiceKeyOf(v) {
    return v ? (v.voiceURI || v.name || "") : "";
  }

  function detectJaVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      state.hasJaVoice = false;
      return [];
    }
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length > 0) {
      state.hasJaVoice = filterJapaneseVoices(voices).length > 0;
    }
    return voices;
  }

  function getJapaneseVoiceList() {
    return filterJapaneseVoices(detectJaVoices());
  }

  function applySlotPitchRate(voice, effectiveGender, slot, baseRate, tier, forcedSingleFallback, allowAutoPitchFix, roleTempo) {
    const vTag = `${(voice && voice.name) || ""} ${(voice && voice.voiceURI) || ""}`;
    const isFemaleSoundingMale = allowAutoPitchFix
      && effectiveGender === "male"
      && voice
      && !MALE_VOICE_RE.test(vTag)
      && (FEMALE_VOICE_RE.test(vTag) || GOOGLE_FEMALE_DEFAULT_RE.test(vTag));

    const hasExplicitTempo = roleTempo !== undefined && roleTempo !== null && String(roleTempo).trim() !== "";
    const tempoFactor = resolveTempoFactor(roleTempo, slot, true, effectiveGender);
    const calcRate = (fallbackFactor) => {
      const f = hasExplicitTempo ? tempoFactor : (slot > 0 ? tempoFactor : fallbackFactor);
      return Number(Math.min(1.5, Math.max(0.55, baseRate * f)).toFixed(2));
    };

    if (forcedSingleFallback || isFemaleSoundingMale) {
      if (effectiveGender === "male") {
        const pitch = slot > 0 ? 0.72 : 0.85;
        const rate = calcRate(0.95);
        return {
          voice,
          pitch,
          rate,
          tier,
          label: voice ? `${voice.name} (Pitch ${pitch} · ${rate}×)` : `Fallback Pria (Pitch ${pitch})`
        };
      }
      if (effectiveGender === "female") {
        const pitch = slot > 0 ? 1.24 : 1.12;
        const rate = calcRate(1.0);
        return {
          voice,
          pitch,
          rate,
          tier,
          label: voice ? `${voice.name} (Pitch ${pitch} · ${rate}×)` : `Fallback Wanita (Pitch ${pitch})`
        };
      }
    }

    if (slot > 0 && effectiveGender === "male") {
      const rate = calcRate(0.86);
      return {
        voice,
        pitch: 0.82,
        rate,
        tier,
        label: voice ? `${voice.name} (${rate}×)` : `Pria #${slot + 1} (${rate}×)`
      };
    }
    if (slot > 0 && effectiveGender === "female") {
      const rate = calcRate(0.86);
      return {
        voice,
        pitch: 1.16,
        rate,
        tier,
        label: voice ? `${voice.name} (${rate}×)` : `Wanita #${slot + 1} (${rate}×)`
      };
    }
    const rate = calcRate(1.0);
    return {
      voice,
      pitch: 1.0,
      rate,
      tier,
      label: (voice && voice.name) || "Default ja-JP"
    };
  }

  function resolveJapaneseVoice(gender, roleSlot, roleTempo) {
    const baseRate = state.speechRate || 1.0;
    const slot = Math.max(0, Number(roleSlot) || 0);
    const normGender = gender === "male" || gender === "female" ? gender : "neutral";
    const effectiveGender = normGender === "neutral"
      ? "neutral"
      : (state.voiceSwapGender ? (normGender === "male" ? "female" : "male") : normGender);

    const jpVoices = getJapaneseVoiceList();
    const tagOf = (v) => `${(v && v.name) || ""} ${(v && v.voiceURI) || ""}`;

    // Manual override via Pengaturan Audio
    const manualURI = effectiveGender === "male"
      ? state.voiceMaleURI
      : effectiveGender === "female"
        ? state.voiceFemaleURI
        : "";
    if (manualURI) {
      const manualVoice = jpVoices.find((v) => voiceKeyOf(v) === manualURI);
      if (manualVoice) {
        return applySlotPitchRate(manualVoice, effectiveGender, slot, baseRate, 1, false, false, roleTempo);
      }
    }

    const malePool = jpVoices.filter((v) => MALE_VOICE_RE.test(tagOf(v)));
    const femalePool = jpVoices.filter((v) => FEMALE_VOICE_RE.test(tagOf(v)));
    const googleFemale = jpVoices.find((v) => GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v))) || null;

    // Prioritas 1: Deteksi nama suara spesifik pria vs wanita
    if (effectiveGender === "male" && malePool.length > 0) {
      const chosen = malePool[slot % malePool.length];
      const needPitchSplit = malePool.length === 1 ? slot : (slot >= malePool.length ? slot : 0);
      return applySlotPitchRate(chosen, "male", needPitchSplit, baseRate, 1, false, true, roleTempo);
    }
    if (effectiveGender === "female" && femalePool.length > 0) {
      const chosen = femalePool[slot % femalePool.length];
      const needPitchSplit = femalePool.length === 1 ? slot : (slot >= femalePool.length ? slot : 0);
      return applySlotPitchRate(chosen, "female", needPitchSplit, baseRate, 1, false, true, roleTempo);
    }

    // Prioritas 2: 2+ suara ja-JP tanpa label gender lengkap -> pasangkan suara berbeda (Google 日本語 cenderung wanita)
    if (jpVoices.length >= 2 && (effectiveGender === "male" || effectiveGender === "female")) {
      let vMale = malePool[0] || null;
      let vFemale = femalePool[0] || (!vMale || googleFemale !== vMale ? googleFemale : null) || null;
      if (!vMale) {
        vMale = jpVoices.find((v) => v !== vFemale && !GOOGLE_FEMALE_DEFAULT_RE.test(tagOf(v)))
          || jpVoices.find((v) => v !== vFemale)
          || jpVoices[0];
      }
      if (!vFemale || vFemale === vMale) {
        vFemale = jpVoices.find((v) => v !== vMale) || jpVoices[1];
      }
      const chosen = effectiveGender === "male" ? vMale : vFemale;
      return applySlotPitchRate(chosen, effectiveGender, slot, baseRate, 2, false, true, roleTempo);
    }

    // Prioritas 3: Fallback tunggal via pitch & rate
    const single = jpVoices[0] || null;
    if (effectiveGender === "male" || effectiveGender === "female") {
      return applySlotPitchRate(single, effectiveGender, slot, baseRate, 3, true, true, roleTempo);
    }
    return {
      voice: single,
      pitch: 1.0,
      rate: baseRate,
      tier: single ? 1 : 3,
      label: (single && single.name) || "Default ja-JP"
    };
  }

  function describeVoiceRouterStatus() {
    const jpVoices = getJapaneseVoiceList();
    const m0 = resolveJapaneseVoice("male", 0);
    const m1 = resolveJapaneseVoice("male", 1);
    const f0 = resolveJapaneseVoice("female", 0);
    const swapTag = state.voiceSwapGender ? " [Mode Tukar Pria↔Wanita Aktif]" : "";
    if (jpVoices.length === 0) {
      return `⚠️ Suara ja-JP belum terdeteksi; Fallback Prioritas 3 aktif (Pria #1 pitch 0.85 · Pria #2 pitch 0.72 · Wanita pitch 1.12)${swapTag}.`;
    }
    const cloudNote = isCloudNeuralVoice(m0.voice) || isCloudNeuralVoice(f0.voice)
      ? " · Cloud/Edge Neural: pembeda multi-tokoh via tempo bicara"
      : "";
    const multiMale = m1.pitch !== m0.pitch || m1.rate !== m0.rate || voiceKeyOf(m1.voice) !== voiceKeyOf(m0.voice)
      ? ` · Pria #2: ${m1.label}`
      : "";
    return `✓ ${jpVoices.length} suara ja-JP${swapTag} · Pria #1: [P${m0.tier}] ${m0.label}${multiMale} · Wanita: [P${f0.tier}] ${f0.label}${cloudNote}`;
  }

  function updateKaiwaErrorBannerDom() {
    const banner = document.getElementById("kaiwaErrorBanner");
    if (!banner) return;
    if (state.kaiwaLastError) {
      banner.hidden = false;
      banner.textContent = `⚠️ ${state.kaiwaLastError}`;
    } else {
      banner.hidden = true;
      banner.textContent = "";
    }
  }

  const kaiwaPlayback = { timerId: null, runToken: 0 };
  let ttsSpeakTimerId = null;
  let ttsWatchdogTimerId = null;
  let ttsSpeakToken = 0;
  let activeSpeakBtn = null;

  function stopKaiwaPlayback(rerender) {
    kaiwaPlayback.runToken += 1;
    ttsSpeakToken += 1;
    if (kaiwaPlayback.timerId !== null) {
      clearTimeout(kaiwaPlayback.timerId);
      kaiwaPlayback.timerId = null;
    }
    if (ttsSpeakTimerId !== null) {
      clearTimeout(ttsSpeakTimerId);
      ttsSpeakTimerId = null;
    }
    if (ttsWatchdogTimerId !== null) {
      clearTimeout(ttsWatchdogTimerId);
      ttsWatchdogTimerId = null;
    }
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("is-speaking");
      activeSpeakBtn = null;
    }
    if (typeof window !== "undefined") {
      window.__mnnActiveUtter = null;
      if ("speechSynthesis" in window && window.speechSynthesis.cancel) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    }
    const wasPlaying = state.kaiwaPlaying || state.kaiwaLineIdx !== -1 || state.choukaiPlaying || state.dokkaiPlaying;
    state.kaiwaPlaying = false;
    state.kaiwaLineIdx = -1;
    state.kaiwaRepeatPause = false;
    state.choukaiPlaying = false;
    state.dokkaiPlaying = false;
    state.choukaiPlayToken += 1;
    if (rerender && wasPlaying) {
      if (state.view === "chapter" && state.activeTab === "kaiwa") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterKaiwa(ch);
      } else if (state.view === "chapter" && state.activeTab === "dokkai") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterDokkai(ch);
      } else if (state.view === "chapter" && state.activeTab === "choukai") {
        const ch = getChapter(state.selectedNum);
        if (ch) renderChapterChoukai(ch);
      } else if (state.view === "kaiwa_casual") {
        renderKaiwaCasualView();
      }
    }
  }

  function speakJapanese(rawText, triggerEl, opts) {
    const text = cleanJpSpeech(rawText);
    if (!text) return;
    const options = opts && typeof opts === "object" ? opts : {};
    const audioSupport = assessN5AudioSupport(typeof window !== "undefined" ? window : null);
    if (!audioSupport.supported) {
      if (typeof options.onError === "function") options.onError("unsupported");
      else if (typeof options.onEnd === "function") options.onEnd();
      else openProfileModal("Browser kamu belum mendukung Web Speech API untuk audio teks-ke-suara.");
      return;
    }
    try {
      const synth = window.speechSynthesis;
      if (ttsSpeakTimerId !== null) {
        clearTimeout(ttsSpeakTimerId);
        ttsSpeakTimerId = null;
      }
      if (ttsWatchdogTimerId !== null) {
        clearTimeout(ttsWatchdogTimerId);
        ttsWatchdogTimerId = null;
      }
      if (activeSpeakBtn && activeSpeakBtn !== triggerEl) {
        activeSpeakBtn.classList.remove("is-speaking");
      }
      const speakToken = ++ttsSpeakToken;
      const wasActive = Boolean(synth.speaking || synth.pending);
      if (wasActive && synth.cancel) {
        try { synth.cancel(); } catch {}
      }

      const startSpeak = () => {
        if (speakToken !== ttsSpeakToken) return;
        const utter = new SpeechSynthesisUtterance(text);
        const cfg = resolveJapaneseVoice(options.gender, options.roleSlot, options.roleTempo);
        utter.lang = "ja-JP";
        utter.rate = cfg.rate;
        utter.pitch = cfg.pitch;
        if (cfg.voice) utter.voice = cfg.voice;

        // Cegah Chromium garbage-collect utterance saat audio belum selesai
        window.__mnnActiveUtter = utter;
        activeSpeakBtn = triggerEl || null;
        if (triggerEl) triggerEl.classList.add("is-speaking");

        let finished = false;
        let started = false;
        const clearWatchdog = () => {
          if (ttsWatchdogTimerId !== null) {
            clearTimeout(ttsWatchdogTimerId);
            ttsWatchdogTimerId = null;
          }
        };
        const done = () => {
          if (finished) return;
          finished = true;
          clearWatchdog();
          if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
          if (triggerEl) triggerEl.classList.remove("is-speaking");
          if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
          if (speakToken === ttsSpeakToken && typeof options.onEnd === "function") options.onEnd();
        };

        utter.onstart = () => {
          started = true;
          clearWatchdog();
          if (state.kaiwaLastError) {
            state.kaiwaLastError = "";
            updateKaiwaErrorBannerDom();
          }
          if (speakToken === ttsSpeakToken && typeof options.onStart === "function") options.onStart();
        };
        utter.onend = done;
        utter.onerror = (ev) => {
          const errCode = ev && ev.error ? String(ev.error) : "";
          const isCancel = errCode === "canceled" || errCode === "interrupted";
          clearWatchdog();
          if (!isCancel && errCode) {
            const vLabel = cfg.voice ? ` (${cfg.voice.name})` : "";
            state.kaiwaLastError = `Audio browser error (${errCode})${vLabel}. Coba klik "⇄ Tukar Suara" atau ganti suara di Pengaturan Audio.`;
            updateKaiwaErrorBannerDom();
            if (speakToken === ttsSpeakToken && typeof options.onError === "function") {
              finished = true;
              if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
              if (triggerEl) triggerEl.classList.remove("is-speaking");
              if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
              options.onError(errCode);
              return;
            }
          }
          done();
        };

        if (options.watchdog) {
          ttsWatchdogTimerId = setTimeout(() => {
            ttsWatchdogTimerId = null;
            if (!started && !synth.speaking && speakToken === ttsSpeakToken && !finished) {
              finished = true;
              try { if (synth.cancel) synth.cancel(); } catch {}
              if (window.__mnnActiveUtter === utter) window.__mnnActiveUtter = null;
              if (triggerEl) triggerEl.classList.remove("is-speaking");
              if (activeSpeakBtn === triggerEl) activeSpeakBtn = null;
              if (typeof options.onError === "function") options.onError("timeout");
              else if (typeof options.onEnd === "function") options.onEnd();
            }
          }, N5_AUDIO_STARTUP_WATCHDOG_MS);
        }

        if (synth.resume) {
          try { synth.resume(); } catch {}
        }
        synth.speak(utter);
      };

      if (wasActive) {
        ttsSpeakTimerId = setTimeout(() => {
          ttsSpeakTimerId = null;
          startSpeak();
        }, 50);
      } else {
        startSpeak();
      }
    } catch (err) {
      state.kaiwaLastError = `Gagal memulai audio browser (${err && err.message ? err.message : "unknown"}).`;
      updateKaiwaErrorBannerDom();
      if (triggerEl) triggerEl.classList.remove("is-speaking");
      if (typeof options.onError === "function") options.onError("exception");
      else if (typeof options.onEnd === "function") options.onEnd();
    }
  }

  return {
    ttsBtnHtml,
    voiceKeyOf,
    detectJaVoices,
    getJapaneseVoiceList,
    resolveJapaneseVoice,
    describeVoiceRouterStatus,
    stopKaiwaPlayback,
    speakJapanese,
    kaiwaPlayback
  };
}
