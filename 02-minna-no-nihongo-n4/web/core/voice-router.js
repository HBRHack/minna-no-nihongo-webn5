/**
 * 3-Layer Japanese Voice Router, pembersih teks TTS Kaiwa, & pengatur tempo/timeout
 * (Dipakai bersama oleh Desktop web/app.js dan Mobile web/mobile/mobile.js).
 */

import { stripFuriganaForTts } from "./furigana.js";

export const KAIWA_TIMING = Object.freeze({
  LISTEN_REPEAT_PAUSE_MS: 4000,
  MUTED_GENDER_SILENCE_MS: 2600,
  NORMAL_GAP_MS: 450
});

const MALE_VOICE_RE = /\b(ichiro|keita|otoya|takumi|hattori|naoki|daichi|kenji|male|man)\b|男/i;
const FEMALE_VOICE_RE = /\b(haruka|ayumi|kyoko|sayaka|nanami|mizuki|o-?ren|female|woman)\b|女/i;
const GOOGLE_FEMALE_DEFAULT_RE = /Google\s*日本語/i;

export function extractKaiwaTtsText(entry) {
  if (!entry) return "";
  if (typeof entry === "string") return stripFuriganaForTts(entry);
  const raw = typeof entry.tts === "string" && entry.tts.trim() ? entry.tts : entry.jp || "";
  return stripFuriganaForTts(raw);
}

export function computeSafetyTimeoutMs(text, rate = 1.0) {
  const safeRate = Math.max(0.55, Math.min(1.5, Number(rate) || 1.0));
  const len = String(text || "").length;
  const est = Math.round(((len * 220) / safeRate) + 9000);
  return Math.max(15000, Math.min(45000, est));
}

export function resolveTempoFactor(roleTempo, slot = 0) {
  const key = String(roleTempo || "").trim().toLowerCase();
  const map = { berwibawa: 0.90, tenang: 0.94, normal: 1.00, lincah: 1.06 };
  if (key in map) return map[key];
  const parsed = Number(key);
  if (Number.isFinite(parsed) && parsed > 0) return Math.min(1.35, Math.max(0.65, parsed));
  return slot > 0 ? 0.92 : 1.0;
}

export function filterJapaneseVoices(voices) {
  const list = Array.isArray(voices) ? voices : [];
  const strict = list.filter((v) => /^ja[-_]?jp/i.test(String(v?.lang || "")));
  if (strict.length > 0) return strict;
  return list.filter((v) => /^ja\b/i.test(String(v?.lang || "")));
}

function voiceTagOf(v) {
  return `${(v && v.name) || ""} ${(v && v.voiceURI) || ""}`;
}

export function voiceKeyOf(v) {
  return v ? (v.voiceURI || v.name || "") : "";
}

function applySlotPitchRate(voice, effectiveGender, slot, baseRate, tier, forcedSingleFallback, allowAutoPitchFix, roleTempo) {
  const tag = voiceTagOf(voice);
  const isFemaleSoundingMale =
    allowAutoPitchFix &&
    effectiveGender === "male" &&
    voice &&
    !MALE_VOICE_RE.test(tag) &&
    (FEMALE_VOICE_RE.test(tag) || GOOGLE_FEMALE_DEFAULT_RE.test(tag));

  const factor = resolveTempoFactor(roleTempo, slot);
  const calcRate = (fallbackFactor) =>
    Number(Math.min(1.5, Math.max(0.55, baseRate * (roleTempo ? factor : slot > 0 ? factor : fallbackFactor))).toFixed(2));

  if (forcedSingleFallback || isFemaleSoundingMale) {
    if (effectiveGender === "male") {
      const pitch = slot > 0 ? 0.72 : 0.85;
      const rate = calcRate(0.95);
      return { voice, pitch, rate, tier, label: voice ? `${voice.name} (Pitch ${pitch})` : `Fallback Pria (Pitch ${pitch})` };
    }
    if (effectiveGender === "female") {
      const pitch = slot > 0 ? 1.24 : 1.12;
      const rate = calcRate(1.0);
      return { voice, pitch, rate, tier, label: voice ? `${voice.name} (Pitch ${pitch})` : `Fallback Wanita (Pitch ${pitch})` };
    }
  }

  if (slot > 0 && effectiveGender === "male") {
    const rate = calcRate(0.86);
    return { voice, pitch: 0.82, rate, tier, label: voice ? `${voice.name} (${rate}×)` : `Pria #${slot + 1}` };
  }
  if (slot > 0 && effectiveGender === "female") {
    const rate = calcRate(0.86);
    return { voice, pitch: 1.16, rate, tier, label: voice ? `${voice.name} (${rate}×)` : `Wanita #${slot + 1}` };
  }

  const rate = calcRate(1.0);
  return { voice, pitch: 1.0, rate, tier, label: (voice && voice.name) || "Default ja-JP" };
}

export function resolveJapaneseVoice(
  voices,
  { gender = "neutral", slot = 0, tempo = "normal", baseRate = 1.0, swapGender = false, manualMaleURI = "", manualFemaleURI = "" } = {}
) {
  const safeBaseRate = Math.max(0.55, Math.min(1.5, Number(baseRate) || 1.0));
  const safeSlot = Math.max(0, Number(slot) || 0);
  const normGender = gender === "male" || gender === "female" ? gender : "neutral";
  const effectiveGender =
    normGender === "neutral" ? "neutral" : swapGender ? (normGender === "male" ? "female" : "male") : normGender;

  const jpVoices = filterJapaneseVoices(voices);
  const manualURI = effectiveGender === "male" ? manualMaleURI : effectiveGender === "female" ? manualFemaleURI : "";

  if (manualURI) {
    const manualVoice = jpVoices.find((v) => voiceKeyOf(v) === manualURI);
    if (manualVoice) {
      return applySlotPitchRate(manualVoice, effectiveGender, safeSlot, safeBaseRate, 1, false, false, tempo);
    }
  }

  const malePool = jpVoices.filter((v) => MALE_VOICE_RE.test(voiceTagOf(v)));
  const femalePool = jpVoices.filter((v) => FEMALE_VOICE_RE.test(voiceTagOf(v)));
  const googleFemale = jpVoices.find((v) => GOOGLE_FEMALE_DEFAULT_RE.test(voiceTagOf(v))) || null;

  if (effectiveGender === "male" && malePool.length > 0) {
    const chosen = malePool[safeSlot % malePool.length];
    const pitchSlot = malePool.length === 1 ? safeSlot : safeSlot >= malePool.length ? safeSlot : 0;
    return applySlotPitchRate(chosen, "male", pitchSlot, safeBaseRate, 1, false, true, tempo);
  }
  if (effectiveGender === "female" && femalePool.length > 0) {
    const chosen = femalePool[safeSlot % femalePool.length];
    const pitchSlot = femalePool.length === 1 ? safeSlot : safeSlot >= femalePool.length ? safeSlot : 0;
    return applySlotPitchRate(chosen, "female", pitchSlot, safeBaseRate, 1, false, true, tempo);
  }

  if (jpVoices.length >= 2 && (effectiveGender === "male" || effectiveGender === "female")) {
    let vMale = malePool[0] || null;
    let vFemale = femalePool[0] || (!vMale || googleFemale !== vMale ? googleFemale : null) || null;
    if (!vMale) {
      vMale = jpVoices.find((v) => v !== vFemale && !GOOGLE_FEMALE_DEFAULT_RE.test(voiceTagOf(v)))
        || jpVoices.find((v) => v !== vFemale)
        || jpVoices[0];
    }
    if (!vFemale || vFemale === vMale) {
      vFemale = jpVoices.find((v) => v !== vMale) || jpVoices[1];
    }
    const chosen = effectiveGender === "male" ? vMale : vFemale;
    return applySlotPitchRate(chosen, effectiveGender, safeSlot, safeBaseRate, 2, false, true, tempo);
  }

  const single = jpVoices[0] || null;
  if (effectiveGender === "male" || effectiveGender === "female") {
    return applySlotPitchRate(single, effectiveGender, safeSlot, safeBaseRate, 3, true, true, tempo);
  }
  return { voice: single, pitch: 1.0, rate: safeBaseRate, tier: single ? 1 : 3, label: (single && single.name) || "Default ja-JP" };
}

export function describeVoiceRouterStatus(voices, opts = {}) {
  const jpVoices = filterJapaneseVoices(voices);
  const m0 = resolveJapaneseVoice(jpVoices, { ...opts, gender: "male", slot: 0 });
  const f0 = resolveJapaneseVoice(jpVoices, { ...opts, gender: "female", slot: 0 });
  const swapTag = opts.swapGender ? " [Tukar Pria↔Wanita]" : "";
  if (jpVoices.length === 0) {
    return `⚠️ Suara ja-JP belum tersedia; Tier 3 aktif (Pria pitch 0.85 · Wanita pitch 1.12)${swapTag}.`;
  }
  return `✓ ${jpVoices.length} suara ja-JP${swapTag} · Pria: [Tier ${m0.tier}] ${m0.label} · Wanita: [Tier ${f0.tier}] ${f0.label}`;
}
