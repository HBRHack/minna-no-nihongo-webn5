/**
 * Helper Jawaban Cepat (`quickAnswer`) & Pembahasan Analisis 4 Opsi A/B/C/D (`optionExplains`)
 * untuk seluruh kuis N4 (Kuis Bab, Tes Akhir, Dokkai, Kuis Kaiwa, & Drill).
 */

import { escapeHtml, renderFuriganaHtml, stripFuriganaForTts } from "./furigana.js";

/**
 * Mengambil ringkasan Jawaban Cepat 1 baris (memakai `q.quickAnswer` bila ada, fallback kalimat pertama `q.explain`).
 * @param {Record<string, any> | null | undefined} q
 */
export function getQuestionQuickAnswer(q) {
  if (!q || typeof q !== "object") return "";
  if (typeof q.quickAnswer === "string" && q.quickAnswer.trim()) {
    return q.quickAnswer.trim();
  }
  const exp = String(q.explain || "").trim();
  if (!exp) return "";
  const firstSentence = exp.split(/(?<=[.!?])\s+/)[0] || exp;
  return firstSentence.length > 150 ? `${firstSentence.slice(0, 147)}...` : firstSentence;
}

/**
 * Merender kartu analisis tiap opsi A/B/C/D dengan status benar/pilihan salah/salah.
 * @param {Record<string, any>} q
 * @param {number | null | undefined} pickedIdx
 * @param {{ clsPrefix?: string, showRomaji?: boolean, showOptionId?: boolean }} [opts]
 */
export function renderOptionBreakdownHtml(q, pickedIdx, opts = {}) {
  if (!q || !Array.isArray(q.options) || q.options.length === 0) return "";
  const cls = opts.clsPrefix || "opt-exp";
  const showRomaji = opts.showRomaji !== false;
  const showOptionId = opts.showOptionId !== false;
  const letters = ["A", "B", "C", "D"];
  const hasManual = Array.isArray(q.optionExplains) && q.optionExplains.length === q.options.length;
  const correctRaw = q.options[q.answer];
  const correctJp = typeof correctRaw === "string" ? correctRaw : correctRaw?.jp || correctRaw?.text || "";
  const correctClean = stripFuriganaForTts(correctJp);

  const items = q.options
    .map((opt, idx) => {
      const jp = typeof opt === "string" ? opt : opt?.jp || opt?.text || "";
      const romaji = typeof opt === "string" ? "" : opt?.romaji || "";
      const isCorrect = idx === q.answer;
      const isPickedWrong = pickedIdx === idx && !isCorrect;
      const stateCls = isCorrect ? "is-correct" : isPickedWrong ? "is-picked-wrong" : "is-wrong";
      const badgeText = isCorrect ? "✓ Benar" : isPickedWrong ? "✕ Pilihanmu" : "✕ Salah";
      const reason = hasManual
        ? String(q.optionExplains[idx] || "")
        : isCorrect
        ? String(q.explain || "Sesuai dengan pola tata bahasa dan konteks kalimat.")
        : `Kurang tepat untuk konteks soal ini — bentuk yang tepat adalah 「${correctClean}」.`;

      const romHtml = showRomaji && romaji ? ` <span class="${escapeHtml(cls)}-romaji">(${escapeHtml(romaji)})</span>` : "";
      const idHtml =
        showOptionId && Array.isArray(q.optionsId) && q.optionsId[idx]
          ? ` <span class="${escapeHtml(cls)}-id"> — 🇮🇩 ${escapeHtml(q.optionsId[idx])}</span>`
          : "";

      return `
        <div class="${escapeHtml(cls)}-item ${stateCls}">
          <div class="${escapeHtml(cls)}-head">
            <span class="${escapeHtml(cls)}-letter">${letters[idx] || idx + 1}</span>
            <span class="${escapeHtml(cls)}-jp">${renderFuriganaHtml(jp)}${romHtml}${idHtml}</span>
            <span class="${escapeHtml(cls)}-badge ${stateCls}">${badgeText}</span>
          </div>
          <p class="${escapeHtml(cls)}-text">${renderFuriganaHtml(reason)}</p>
        </div>
      `;
    })
    .join("");

  return `<div class="${escapeHtml(cls)}-list">${items}</div>`;
}
