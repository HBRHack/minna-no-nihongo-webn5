/**
 * Konfigurasi inti Studio Minna no Nihongo II (JLPT N4 — Bab 26-50, Edisi 2).
 * Satu sumber kebenaran untuk ASSET_VERSION, storage namespace, kebijakan edisi,
 * dan limitasi fitur /mobile/ (paritas N5 v30).
 */

export const ASSET_VERSION = "20261202-n4-v13";
export const N5_PREREQ_URL = "https://minna-no-nihongo-n5.netlify.app";

export const STORAGE_KEYS = Object.freeze({
  PROFILES: "mnn_n4_profiles_v1",
  PREFS: "mnn_n4_prefs_v1",
  THEME: "mnn_n4_theme_mode_v1",
  UI_MODE: "mnn_n4_ui_mode",
  PREREQ_ACK: "mnn_n4_prereq_n5_ack_v1"
});

export const BAB_RANGE = Object.freeze({
  MIN: 26,
  MAX: 50,
  TOTAL: 25
});

export const EXPECTED_QUESTIONS_PER_BAB = 100;
export const CHAPTER_QUIZ_MIN = 15;
export const CHAPTER_QUIZ_MAX = 25;
export const FINAL_MAX_PER_BAB = 10;
export const FINAL_HARD_CAP = 250;

export const EDITION_POLICY = Object.freeze({
  PRIMARY: 2,
  LEGACY: 1
});

export const READING_AID_MODES = Object.freeze(["furigana", "kanji_only", "romaji"]);

export const MOBILE_ALLOWED_TABS = Object.freeze([
  "kotoba",
  "kquiz",
  "mquiz",
  "kaiwa",
  "refs",
  "kanji"
]);

export const DESKTOP_ONLY_FEATURES = Object.freeze([
  "materi",
  "lab",
  "dokkai",
  "cheatsheet",
  "final_exam"
]);

export const MOBILE_TAB_META = Object.freeze({
  kotoba: {
    icon: "🃏",
    label: "Kotoba",
    subtitle: "Kotoba · Swipe, Tabel Edisi 2, & Flip Kartu"
  },
  kquiz: {
    icon: "⚡",
    label: "Kuis Kotoba",
    subtitle: "Kuis Kotoba · Pilihan Ganda, Recall, & Ujian"
  },
  mquiz: {
    icon: "📝",
    label: "Kuis Modul",
    subtitle: "Kuis Modul Flash/Rapid · Bab 26–50 (10–25 Soal Acak)"
  },
  kaiwa: {
    icon: "🎧",
    label: "Kaiwa",
    subtitle: "Kaiwa · Audio Dialog, Mode Tirukan, & Voice Router"
  },
  refs: {
    icon: "🇯🇵",
    label: "Referensi",
    subtitle: "Panduan Jepang · Rambu, Alamat, Gaji, Komunikasi & Survive"
  },
  kanji: {
    icon: "漢",
    label: "Kanji N4",
    subtitle: "Kanji N4 · On'yomi, Kun'yomi, & Kuis Bacaan"
  }
});

export const N4_SYLLABUS_BLOCKS = Object.freeze([
  {
    id: "26-30",
    range: [26, 30],
    label: "Bab 26–30",
    focus: "Penjelasan (んです), Bentuk Potensial (可能形), ながら, し, ～てあります & ～ておきます"
  },
  {
    id: "31-35",
    range: [31, 35],
    label: "Bab 31–35",
    focus: "Bentuk Maksud (意向形), つもりです, ほうがいいです, Perintah & Larangan, Bersyarat ～ば & ～なら"
  },
  {
    id: "36-40",
    range: [36, 40],
    label: "Bab 36–40",
    focus: "ようにします・ようになります, nominalisasi の, dugaan でしょう・かもしれません, pertanyaan sisipan, てみます"
  },
  {
    id: "41-45",
    range: [41, 45],
    focus: "Memberi/menerima sopan (いただきます・くださいます), ために・のに, dugaan visual そうです, すぎます, やすい・にくい"
  },
  {
    id: "46-50",
    range: [46, 50],
    focus: "ところ, はず, kabar angin (そうです・ようです), Bentuk Pasif (受身), Kausatif (使役), & Keigo (尊敬語・謙譲語)"
  }
]);
