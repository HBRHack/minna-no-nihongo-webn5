#!/usr/bin/env node
/**
 * Uji logika Recall 2 arah Kotoba N5 (tanpa browser).
 *
 *   node tools/test-kotoba-recall.mjs
 *
 * Fokus: pencocokan arti Indonesia, konversi romaji→kana, hint kana 3 klik,
 * blok kana, arah campur, dan evaluasi retry/requeue.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = { console };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../web/shared-core.js", import.meta.url), "utf8"), ctx);
vm.runInContext(fs.readFileSync(new URL("../web/data/kotoba-1-25.js", import.meta.url), "utf8"), ctx);
const S = ctx.MNN_SHARED;
const all = Object.values(ctx.MNN_KOTOBA).flat();

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok  ${name}`);
}

check("semua kartu menerima artinya sendiri (jp2id)", () => {
  const bad = all.filter((card) => !S.isKotobaMeaningMatch(card.arti, card));
  assert.deepEqual(bad.map((c) => c.id), []);
});

check("setiap kartu punya minimal satu jawaban arti yang sah", () => {
  const empty = all.filter((card) => S.getAcceptedKotobaMeanings(card).length === 0);
  assert.deepEqual(empty.map((c) => c.id), []);
});

check("arti penuh dalam kurung tetap bisa dijawab", () => {
  const ids = ["k1_5", "k1_44", "k3_51"];
  ids.forEach((id) => {
    const card = all.find((c) => c.id === id);
    assert.ok(card, `kartu ${id} harus ada`);
    assert.ok(S.isKotobaMeaningMatch(card.arti, card), `${id} harus menerima artinya sendiri`);
  });
});

check("arti Indonesia tidak menerima jawaban Jepang/romaji", () => {
  const card = all.find((c) => S.getAcceptedKotobaMeanings(c).length > 1);
  assert.ok(card);
  assert.equal(S.isKotobaMeaningMatch(card.kana, card), false);
  assert.equal(S.isKotobaMeaningMatch(card.romaji, card), false);
});

check("arti dengan variasi imbuhan tetap diterima", () => {
  const card = all.find((c) => /makan/i.test(c.arti));
  assert.ok(card, "harus ada kartu arti 'makan'");
  const normalized = S.normalizeKotobaMeaning(card.arti);
  assert.ok(S.isKotobaMeaningMatch(normalized, card));
});

check("konversi romaji dasar ke kana", () => {
  assert.equal(S.convertMixedRomajiToKana("tabemasu"), "たべます");
  assert.equal(S.convertMixedRomajiToKana("shinbun"), "しんぶん");
  assert.equal(S.convertMixedRomajiToKana("onna"), "おんな");
  assert.equal(S.convertMixedRomajiToKana("kitte"), "きって");
  assert.equal(S.convertMixedRomajiToKana("せんせい"), "せんせい");
});

check("konversi live hanya mengubah akhiran romaji", () => {
  assert.equal(S.convertLiveRomajiInput("tabe"), "たべ");
  assert.equal(S.convertLiveRomajiInput("たべma"), "たべま");
  assert.equal(S.convertLiveRomajiInput("たべます"), "たべます");
});

check("hint hanya membuka karakter kana dan maksimal 3", () => {
  const card = all.find((c) => S.buildKotobaHintState(c, 0).length >= 5);
  assert.ok(card);
  const full = S.buildKotobaHintState(card, 0);
  const answerChars = new Set(full.chars);
  for (let clicks = 1; clicks <= 5; clicks += 1) {
    const h = S.buildKotobaHintState(card, clicks);
    assert.ok(h.revealedIndexes.length <= 3, "maksimal 3 huruf");
    h.revealedIndexes.forEach((idx) => {
      assert.ok(idx >= 0 && idx < full.length);
      assert.ok(answerChars.has(full.chars[idx]), "yang dibuka harus karakter kana dari jawaban");
    });
    assert.ok(h.length - h.revealedIndexes.length >= 1, "selalu ada minimal 1 huruf tersembunyi");
  }
  assert.equal(S.buildKotobaHintState(card, 3).isMax, true);
  assert.equal(S.buildKotobaHintState(card, 99).clicks, S.buildKotobaHintState(card, 3).clicks);
});

check("hint kartu satu huruf tidak tersedia", () => {
  const card = all.find((c) => S.buildKotobaHintState(c, 0).length === 1);
  if (card) {
    const h = S.buildKotobaHintState(card, 1);
    assert.equal(h.canHint, false);
    assert.equal(h.revealedIndexes.length, 0);
  }
});

check("blok kana memuat semua unit jawaban dan 2 pengecoh", () => {
  const card = all.find((c) => { const b = S.buildKotobaKanaBlocks(c); return b.units.length >= 3; });
  assert.ok(card);
  const built = S.buildKotobaKanaBlocks(card);
  assert.ok(built.units.length >= 3);
  assert.equal(built.distractors.length, 2);
  assert.equal(built.blocks.length, built.units.length + 2);
  built.units.forEach((u) => assert.ok(built.blocks.some((b) => b.text === u), `blok ${u} harus ada`));
  assert.equal(built.answer, built.units.join(""));
});

check("arah recall: valid, default id2jp, dan campur bergantian", () => {
  assert.equal(S.sanitizeKotobaRecallDir("id2jp"), "id2jp");
  assert.equal(S.sanitizeKotobaRecallDir("jp2id"), "jp2id");
  assert.equal(S.sanitizeKotobaRecallDir("mixed"), "mixed");
  assert.equal(S.sanitizeKotobaRecallDir("ngawur"), "id2jp");
  assert.equal(S.pickKotobaRecallDir("jp2id", 0, "id2jp"), "jp2id");
  const seq = [0, 1, 2, 3].map((i) => S.pickKotobaRecallDir("mixed", i, "id2jp"));
  assert.deepEqual(seq, ["id2jp", "jp2id", "id2jp", "jp2id"]);
  assert.deepEqual([0, 1].map((i) => S.pickKotobaRecallDir("mixed", i, "jp2id")), ["jp2id", "id2jp"]);
});

check("retry: salah langsung requeue, butuh 2 lolos bersih", () => {
  let rec = S.createKotobaRetryRecord();
  rec = S.evaluateKotobaAttempt(rec, { correct: false, requiredCleanPasses: 2, maxRequeues: 3 });
  assert.equal(rec.needsRetry, true);
  assert.equal(rec.shouldRequeue, true);

  rec = S.evaluateKotobaAttempt(rec, { correct: true, requiredCleanPasses: 2, maxRequeues: 3 });
  assert.equal(rec.needsRetry, true);
  assert.equal(rec.shouldRequeue, true);

  rec = S.evaluateKotobaAttempt(rec, { correct: true, requiredCleanPasses: 2, maxRequeues: 3 });
  assert.equal(rec.needsRetry, false);
  assert.equal(rec.shouldRequeue, false);
  assert.equal(rec.cleanPasses, 0);
});

check("retry: hint membatalkan lolos bersih", () => {
  let rec = S.evaluateKotobaAttempt(S.createKotobaRetryRecord(), { correct: false, requiredCleanPasses: 2, maxRequeues: 3 });
  rec = S.evaluateKotobaAttempt(rec, { correct: true, usedHint: true, requiredCleanPasses: 2, maxRequeues: 3 });
  assert.equal(rec.needsRetry, true);
  assert.equal(rec.cleanPasses, 0);
});

check("retry: requeue dibatasi 3 kali", () => {
  let rec = S.createKotobaRetryRecord();
  for (let i = 0; i < 10; i += 1) {
    rec = S.evaluateKotobaAttempt(rec, { correct: false, requiredCleanPasses: 2, maxRequeues: 3 });
  }
  assert.equal(rec.requeues, 3);
  assert.equal(rec.shouldRequeue, false);
  assert.equal(rec.needsRetry, true);
});

check("auto-kana live: nyu/nyo/nn/n' tidak terpotong premature", () => {
  const typeLive = (w) => {
    let buf = "";
    for (const ch of w) buf = S.convertLiveRomajiInput(buf + ch);
    return buf;
  };
  assert.equal(typeLive("nyuuyooku"), "にゅうよおく");
  assert.equal(typeLive("gyuunyuu"), "ぎゅうにゅう");
  assert.equal(typeLive("nyuusu"), "にゅうす");
  assert.equal(typeLive("minna"), "みんな");
  assert.equal(typeLive("nan'youbi"), "なんようび");
  assert.equal(typeLive("kin'youbi"), "きんようび");
  assert.equal(typeLive("hon'ya"), "ほんや");
});

check("seluruh 1.174 kartu (termasuk Katakana) lulus isKotobaRecallAnswerCorrect saat Auto-Kana ON", () => {
  const typeLive = (w) => {
    let buf = "";
    for (const ch of w) buf = S.convertLiveRomajiInput(buf + ch);
    return buf;
  };
  const fails = [];
  for (const card of all) {
    const cleanRom = S.stripKotobaMeta(String(card.romaji || "").split(/[\/／]/)[0]).trim();
    if (!cleanRom || /[^a-zA-Z'\s-]/.test(cleanRom)) continue;
    const typed = typeLive(cleanRom);
    if (!S.isKotobaRecallAnswerCorrect(typed, card, "id2jp")) {
      fails.push(`${card.id} (${card.kana} / ${cleanRom} -> ${typed})`);
    }
  }
  assert.deepEqual(fails, []);
});

check("anti-collision angka/tanggal pada pencocokan arti Indonesia", () => {
  const k544 = all.find((c) => c.id === "k5_44");
  const k535 = all.find((c) => c.id === "k5_35");
  assert.ok(k544 && k535);
  assert.equal(S.isKotobaMeaningMatch("tanggal 10", k544), true);
  assert.equal(S.isKotobaMeaningMatch("10 hari", k544), true);
  assert.equal(S.isKotobaMeaningMatch("tanggal 4", k544), false);
  assert.equal(S.isKotobaMeaningMatch("tanggal 1", k535), true);
  assert.equal(S.isKotobaMeaningMatch("tanggal 2", k535), false);

  const dateCards = all.filter((c) => /^k5_(3[5-9]|4[0-7])$/.test(c.id));
  assert.equal(dateCards.length, 13);
  for (const a of dateCards) {
    for (const b of dateCards) {
      const numA = (a.arti.match(/\d+/) || [""])[0];
      assert.equal(
        S.isKotobaMeaningMatch(`tanggal ${numA}`, b),
        a.id === b.id,
        `tanggal ${numA} vs ${b.id} (${b.arti})`
      );
    }
  }
});

check("blok kana untuk kata Katakana memakai pengecoh Katakana", () => {
  const tv = all.find((c) => c.id === "k2_23");
  assert.ok(tv);
  const built = S.buildKotobaKanaBlocks(tv);
  assert.equal(built.distractors.length, 2);
  built.distractors.forEach((d) => {
    assert.ok(/^[\u30a0-\u30ff]+$/.test(d), `distraktor ${d} harus Katakana`);
  });
});

check("shouldShowKotobaQuizKanji menyembunyikan kanji berangka (tanggal & bilangan)", () => {
  const digitIds = [
    "k5_35", "k5_36", "k5_37", "k5_38", "k5_39", "k5_40", "k5_41", "k5_42",
    "k5_43", "k5_44", "k5_45", "k5_46", "k5_47",
    "k11_5", "k11_6", "k11_7", "k11_8", "k11_9", "k11_10", "k11_11", "k11_12",
    "k11_13", "k11_14", "k11_16", "k11_17",
    "k17_26"
  ];
  digitIds.forEach((id) => {
    const card = all.find((c) => c.id === id);
    assert.ok(card, `${id} harus ada`);
    assert.equal(S.shouldShowKotobaQuizKanji(card), false, `${id} (${card.kanji}) harus disembunyikan di kuis`);
  });
  const normalKanjiCard = all.find((c) => c.kanji && !/[0-9０-９]/.test(c.kanji));
  assert.ok(normalKanjiCard);
  assert.equal(S.shouldShowKotobaQuizKanji(normalKanjiCard), true);
  const noKanjiCard = all.find((c) => !c.kanji);
  assert.ok(noKanjiCard);
  assert.equal(S.shouldShowKotobaQuizKanji(noKanjiCard), false);
});

check("sanitizeKotobaRecallCount mendukung angka custom 1-50, 'all', dan migrasi lama", () => {
  assert.equal(S.sanitizeKotobaRecallCount("all"), "all");
  assert.equal(S.sanitizeKotobaRecallCount("ALL"), "all");
  assert.equal(S.sanitizeKotobaRecallCount(1), 1);
  assert.equal(S.sanitizeKotobaRecallCount(7), 7);
  assert.equal(S.sanitizeKotobaRecallCount("5"), 5);
  assert.equal(S.sanitizeKotobaRecallCount(50), 50);
  assert.equal(S.sanitizeKotobaRecallCount(99), 50);
  assert.equal(S.sanitizeKotobaRecallCount(0), 10);
  assert.equal(S.sanitizeKotobaRecallCount("ngawur"), 10);
});

check("orderKotobaLeastSeen memprioritaskan kata jarang/belum keluar & menjaga Ed. 2 di atas Ed. 1", () => {
  const sample = [
    { id: "a", ed: [2] },
    { id: "b", ed: [2] },
    { id: "c", ed: [2] },
    { id: "d", ed: [1] }
  ];
  const seenMap = { a: 3, b: 0, c: 1, d: 0 };
  const ordered = S.orderKotobaLeastSeen(sample, seenMap);
  assert.deepEqual([...ordered.map((x) => x.id)], ["b", "c", "a", "d"]);
});

check("summarizeKotobaSeen menghitung total, unseenCount, minSeen, maxSeen, dan ronde dengan akurat", () => {
  const pool = [{ id: "k1" }, { id: "k2" }, { id: "k3" }, { id: "k4" }];
  const s0 = S.summarizeKotobaSeen(pool, {});
  assert.deepEqual(
    { total: s0.total, unseenCount: s0.unseenCount, minSeen: s0.minSeen, maxSeen: s0.maxSeen, round: s0.round, remainingInRound: s0.remainingInRound, seenInRound: s0.seenInRound },
    { total: 4, unseenCount: 4, minSeen: 0, maxSeen: 0, round: 1, remainingInRound: 4, seenInRound: 0 }
  );
  const s1 = S.summarizeKotobaSeen(pool, { k1: 2, k3: 1 });
  assert.deepEqual(
    { total: s1.total, unseenCount: s1.unseenCount, minSeen: s1.minSeen, maxSeen: s1.maxSeen, round: s1.round, remainingInRound: s1.remainingInRound, seenInRound: s1.seenInRound },
    { total: 4, unseenCount: 2, minSeen: 0, maxSeen: 2, round: 1, remainingInRound: 2, seenInRound: 2 }
  );
  const s2 = S.summarizeKotobaSeen(pool, { k1: 2, k2: 1, k3: 4, k4: 3 });
  assert.deepEqual(
    { total: s2.total, unseenCount: s2.unseenCount, minSeen: s2.minSeen, maxSeen: s2.maxSeen, round: s2.round, remainingInRound: s2.remainingInRound, seenInRound: s2.seenInRound },
    { total: 4, unseenCount: 0, minSeen: 1, maxSeen: 4, round: 2, remainingInRound: 1, seenInRound: 3 }
  );
  const s3 = S.summarizeKotobaSeen(pool, { k1: 1, k2: 1, k3: 1, k4: 1 });
  assert.equal(s3.round, 2);
  assert.equal(s3.completedRounds, 1);
  assert.equal(s3.remainingInRound, 4);
  assert.equal(s3.seenInRound, 0);
});

console.log(`\n${passed} cek lulus.`);
