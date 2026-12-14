/* JFT-Basic N5 Tryout — Dedicated A4 Print Document Renderer & Preview Modal (Sesi D)
 * Menghasilkan dokumen HTML5 A4 mandiri yang selalu terang (putih/hitam), 1 kolom,
 * anti-tabrakan furigana (<ruby> + line-height 2.08), anti-terpotong card,
 * serta deduplikasi bacaan Seksi 4 agar output cetak/PDF rapi dan terbaca jelas.
 */
(function (root) {
  "use strict";

  const shared =
    (root && root.MNN_SHARED) ||
    (typeof require === "function" ? require("../shared-core.js") : null);

  function esc(val) {
    if (shared && typeof shared.esc === "function") return shared.esc(val);
    return String(val === undefined || val === null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripFurigana(val) {
    if (shared && typeof shared.stripFuriganaMarkup === "function") {
      return shared.stripFuriganaMarkup(val);
    }
    return String(val || "").replace(
      /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g,
      "$1"
    );
  }

  function renderJp(raw, showFurigana = true) {
    const src = showFurigana ? String(raw || "") : stripFurigana(raw);
    if (shared && typeof shared.formatJpHtml === "function") {
      return shared.formatJpHtml(src);
    }
    return esc(src).replace(/\r?\n/g, "<br>");
  }

  function renderPrompt(raw, showFurigana = true) {
    const src = showFurigana ? String(raw || "") : stripFurigana(raw);
    if (shared && typeof shared.formatPromptHtml === "function") {
      return shared.formatPromptHtml(src);
    }
    return renderJp(src, showFurigana);
  }

  function formatDurationId(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m} menit ${rem} detik`;
  }

  function buildPrintableCss() {
    return `
      @page {
        size: A4 portrait;
        margin: 14mm 14mm 16mm 14mm;
      }
      *, *::before, *::after {
        box-sizing: border-box;
      }
      html, body {
        margin: 0;
        padding: 0;
        background: #ffffff !important;
        color: #111827 !important;
        color-scheme: light only;
        font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        font-size: 10pt;
        line-height: 1.55;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      @media screen {
        body {
          background: #e5e7eb !important;
          padding: 12px 10px 24px;
        }
        .pdf-doc {
          background: #ffffff;
          padding: 14mm;
          border-radius: 6px;
          box-shadow: 0 4px 18px rgba(15, 23, 42, 0.14);
        }
      }
      @media print {
        body {
          background: #ffffff !important;
          padding: 0;
        }
        .pdf-doc {
          padding: 0;
          box-shadow: none;
        }
      }
      .pdf-doc {
        width: 100%;
        max-width: 180mm;
        margin: 0 auto;
        overflow-wrap: anywhere;
        word-break: break-word;
      }
      .pdf-header {
        border-bottom: 2px solid #111827;
        padding-bottom: 8px;
        margin-bottom: 12px;
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .pdf-kicker {
        font-size: 8.5pt;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #1d4ed8;
        margin-bottom: 2px;
      }
      .pdf-title {
        margin: 0 0 4px;
        font-size: 15pt;
        font-weight: 800;
        color: #111827;
      }
      .pdf-meta-line {
        font-size: 8.5pt;
        color: #374151;
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
      }
      .pdf-summary-box {
        border: 1.5px solid #cbd5e1;
        border-radius: 6px;
        padding: 10px 12px;
        background: #f8fafc;
        margin-bottom: 14px;
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .pdf-score-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }
      .pdf-score-main {
        font-size: 18pt;
        font-weight: 800;
        font-family: "JetBrains Mono", monospace, sans-serif;
        color: #111827;
      }
      .pdf-status-pill {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 8.5pt;
        font-weight: 700;
        border: 1.5px solid #111827;
      }
      .pdf-status-pill.is-pass {
        border-color: #047857;
        background: #ecfdf5;
        color: #065f46;
      }
      .pdf-status-pill.is-fail {
        border-color: #b91c1c;
        background: #fef2f2;
        color: #991b1b;
      }
      .pdf-sec-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
        margin-top: 6px;
      }
      .pdf-sec-box {
        border: 1px solid #d1d5db;
        border-radius: 4px;
        padding: 5px 8px;
        background: #ffffff;
        font-size: 8.5pt;
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .pdf-weak-babs {
        margin-top: 8px;
        padding-top: 6px;
        border-top: 1px dashed #cbd5e1;
        font-size: 8.5pt;
        color: #92400e;
      }
      .pdf-weak-chip {
        display: inline-block;
        padding: 1px 6px;
        border: 1px solid #d97706;
        border-radius: 4px;
        background: #fffbeb;
        color: #92400e;
        font-weight: 700;
        margin: 2px 4px 0 0;
      }
      .pdf-sec-header {
        margin: 14px 0 8px;
        padding: 5px 10px;
        border-left: 4px solid #1d4ed8;
        background: #eff6ff;
        color: #1e3a8a;
        font-size: 11pt;
        font-weight: 700;
        break-after: avoid;
        page-break-after: avoid;
      }
      .pdf-jp, .pdf-prompt {
        line-height: 2.08;
        font-size: 10.5pt;
        color: #111827;
      }
      .pdf-prompt {
        font-weight: 600;
        margin: 4px 0 6px;
      }
      ruby {
        ruby-position: over;
      }
      rt {
        font-size: 0.62em;
        font-weight: 500;
        color: #374151;
      }
      .conv-block {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .conv-turn {
        display: flex;
        gap: 6px;
        align-items: baseline;
      }
      .conv-speaker {
        font-weight: 700;
        min-width: 18px;
        color: #1d4ed8;
      }
      .pdf-passage-box, .pdf-transcript-box {
        border: 1px solid #cbd5e1;
        border-left: 3px solid #2563eb;
        border-radius: 5px;
        padding: 8px 10px;
        background: #f8fafc;
        margin: 8px 0 10px;
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .pdf-box-title {
        font-size: 8.8pt;
        font-weight: 700;
        color: #1e3a8a;
        margin-bottom: 5px;
      }
      .pdf-passage-row {
        display: flex;
        gap: 8px;
        padding: 3px 0;
        border-bottom: 1px solid #e5e7eb;
      }
      .pdf-passage-row:last-child {
        border-bottom: none;
      }
      .pdf-passage-num {
        font-weight: 700;
        font-size: 8.5pt;
        color: #4b5563;
        min-width: 18px;
        padding-top: 3px;
      }
      .pdf-passage-ref {
        font-size: 8.5pt;
        color: #1e40af;
        background: #eff6ff;
        border: 1px solid #bfdbfe;
        border-radius: 4px;
        padding: 3px 8px;
        margin-bottom: 6px;
        display: inline-block;
      }
      .pdf-q-card {
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        padding: 9px 11px;
        margin-bottom: 10px;
        background: #ffffff;
        break-inside: avoid;
        page-break-inside: avoid;
      }
      .pdf-q-card.is-ok {
        border-left: 4px solid #047857;
      }
      .pdf-q-card.is-bad {
        border-left: 4px solid #b91c1c;
      }
      .pdf-q-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 5px;
        font-size: 8.5pt;
      }
      .pdf-q-badge {
        font-weight: 700;
        color: #1f2937;
      }
      .pdf-q-verdict {
        font-weight: 700;
        padding: 1px 7px;
        border-radius: 999px;
        border: 1px solid #d1d5db;
      }
      .pdf-q-verdict.is-ok {
        color: #065f46;
        border-color: #047857;
        background: #ecfdf5;
      }
      .pdf-q-verdict.is-bad {
        color: #991b1b;
        border-color: #b91c1c;
        background: #fef2f2;
      }
      .pdf-muted {
        font-size: 8.5pt;
        color: #4b5563;
      }
      .pdf-quick-box {
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        border-radius: 4px;
        padding: 5px 8px;
        font-size: 9pt;
        color: #064e3b;
        margin: 6px 0;
      }
      .pdf-explain {
        font-size: 8.8pt;
        color: #374151;
        margin: 4px 0 6px;
      }
      .pdf-opt-list {
        list-style: none;
        margin: 6px 0 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .pdf-opt-item {
        padding: 4px 7px;
        border-radius: 4px;
        border: 1px solid #e5e7eb;
        background: #f9fafb;
        font-size: 9pt;
      }
      .pdf-opt-item.is-correct {
        border-color: #047857;
        background: #ecfdf5;
      }
      .pdf-opt-item.is-wrong {
        border-color: #b91c1c;
        background: #fef2f2;
      }
      .pdf-opt-tag-ok {
        display: inline-block;
        font-size: 7.8pt;
        font-weight: 700;
        color: #065f46;
        border: 1px solid #047857;
        border-radius: 3px;
        padding: 0 4px;
        margin-left: 4px;
      }
      .pdf-opt-tag-wrong {
        display: inline-block;
        font-size: 7.8pt;
        font-weight: 700;
        color: #991b1b;
        border: 1px dashed #b91c1c;
        border-radius: 3px;
        padding: 0 4px;
        margin-left: 4px;
      }
      .pdf-footer {
        margin-top: 14px;
        padding-top: 8px;
        border-top: 1px solid #cbd5e1;
        font-size: 8pt;
        color: #6b7280;
        text-align: center;
      }
    `;
  }

  function renderJftPrintableReportHtml(pack, examResult, answersMap, opts = {}) {
    const safePack = pack && Array.isArray(pack.questions) ? pack : { title: "JFT-Basic N5 Tryout", questions: [] };
    const safeResult = examResult && examResult.score ? examResult : {
      score: {
        scaledScore: 10,
        passed: false,
        passScore: 200,
        totalCorrect: 0,
        totalQuestions: safePack.questions.length,
        rawPct: 0,
        sections: [],
        weakBabs: []
      },
      durationSec: 0,
      finishReason: "Laporan Simulasi"
    };
    const sc = safeResult.score;
    const answers = answersMap && typeof answersMap === "object" ? answersMap : {};
    const filterMode = opts.filterMode === "wrong" ? "wrong" : "all";
    const showFurigana = opts.showFurigana !== false;
    const showRomaji = opts.showRomaji !== false;
    const profileName = String(opts.profileName || "Peserta N5");
    const generatedAt = opts.generatedAt || new Date().toLocaleString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const filteredQuestions = safePack.questions.filter((q) => {
      if (filterMode === "wrong") {
        const picked = answers[q.uid];
        return !(Number.isInteger(picked) && picked === q.answer);
      }
      return true;
    });

    const renderedPassageIds = new Set();
    let currentSection = 0;

    const sectionTitles = {
      1: "Seksi 1 — Script & Vocabulary (文字・語彙)",
      2: "Seksi 2 — Conversation & Expression (会話・表現)",
      3: "Seksi 3 — Listening Comprehension (聴解)",
      4: "Seksi 4 — Reading Comprehension (読解)"
    };

    const bodyCardsHtml = filteredQuestions.length
      ? filteredQuestions
          .map((q) => {
            const parts = [];
            if (q.section !== currentSection) {
              currentSection = q.section;
              parts.push(
                `<h2 class="pdf-sec-header">${esc(sectionTitles[currentSection] || `Seksi ${currentSection}`)}</h2>`
              );
            }

            if (q.section === 4 && Array.isArray(q.passage) && q.passage.length > 0) {
              const pKey = q.passageId || `sec4_${q.passageTitle || q.uid}`;
              if (!renderedPassageIds.has(pKey)) {
                renderedPassageIds.add(pKey);
                parts.push(`
                  <div class="pdf-passage-box">
                    <div class="pdf-box-title">📖 Bacaan Seksi 4: ${esc(q.passageTitle || "Teks Bacaan")}</div>
                    ${q.passage
                      .map(
                        (line, li) => `
                      <div class="pdf-passage-row">
                        <span class="pdf-passage-num">${li + 1}</span>
                        <div style="flex:1;">
                          <div class="pdf-jp">${renderJp(line.jp, showFurigana)}</div>
                          <div class="pdf-muted">${esc(line.id || "")}</div>
                        </div>
                      </div>`
                      )
                      .join("")}
                  </div>
                `);
              }
            }

            const picked = answers[q.uid];
            const isOk = Number.isInteger(picked) && picked === q.answer;
            const pickedLetter = Number.isInteger(picked) ? "ABCD"[picked] : "Kosong";
            const answerLetter = "ABCD"[q.answer] || "A";
            const verdictText = isOk
              ? "✓ BENAR"
              : Number.isInteger(picked)
              ? `✗ SALAH (Anda: ${pickedLetter} · Kunci: ${answerLetter})`
              : `⚠ KOSONG (Kunci: ${answerLetter})`;

            const transcriptHtml =
              q.section === 3 && Array.isArray(q.audioLines) && q.audioLines.length
                ? `
                  <div class="pdf-transcript-box">
                    <div class="pdf-box-title">📜 Transkrip Listening${q.situation ? ` — ${esc(q.situation)}` : ""}</div>
                    ${q.audioLines
                      .map(
                        (line) => `
                      <div class="pdf-passage-row">
                        <span class="pdf-passage-num" style="min-width:72px;">${renderJp(line.speaker || "A", showFurigana)}</span>
                        <div style="flex:1;">
                          <div class="pdf-jp">${renderJp(line.jp, showFurigana)}</div>
                          ${showRomaji && line.romaji ? `<div class="pdf-muted"><em>${esc(line.romaji)}</em></div>` : ""}
                          ${line.id ? `<div class="pdf-muted">${esc(line.id)}</div>` : ""}
                        </div>
                      </div>`
                      )
                      .join("")}
                  </div>
                `
                : q.section === 3 && q.situation
                ? `<div class="pdf-muted" style="margin-bottom:4px;"><strong>Situasi:</strong> ${esc(q.situation)}</div>`
                : "";

            const passageRefHtml =
              q.section === 4 && q.passageTitle
                ? `<div class="pdf-passage-ref">📖 Mengacu ke Bacaan: ${esc(q.passageTitle)}</div>`
                : "";

            const optsHtml = (q.options || [])
              .map((o, oi) => {
                const isKey = oi === q.answer;
                const isUserWrong = oi === picked && !isOk;
                const cls = isKey ? "is-correct" : isUserWrong ? "is-wrong" : "";
                const tag = isKey
                  ? `<span class="pdf-opt-tag-ok">[✓ KUNCI BENAR]</span>`
                  : isUserWrong
                  ? `<span class="pdf-opt-tag-wrong">[✗ JAWABAN ANDA]</span>`
                  : "";
                const exp = Array.isArray(q.optionExplains) ? q.optionExplains[oi] || "" : "";
                return `
                  <li class="pdf-opt-item ${cls}">
                    <div class="pdf-jp">
                      <strong>${"ABCD"[oi]}.</strong> ${renderJp(o.text, showFurigana)}${showRomaji && o.romaji ? ` <em>(${esc(o.romaji)})</em>` : ""}${o.idText ? ` — ${esc(o.idText)}` : ""}${tag}
                    </div>
                    ${exp ? `<div class="pdf-muted">${renderJp(exp, showFurigana)}</div>` : ""}
                  </li>
                `;
              })
              .join("");

            parts.push(`
              <article class="pdf-q-card ${isOk ? "is-ok" : "is-bad"}">
                <div class="pdf-q-head">
                  <span class="pdf-q-badge">#${q.number} · ${esc(q.badge || `Seksi ${q.section}`)}</span>
                  <span class="pdf-q-verdict ${isOk ? "is-ok" : "is-bad"}">${esc(verdictText)}</span>
                </div>
                ${transcriptHtml}
                ${passageRefHtml}
                <div class="pdf-prompt">${renderPrompt(q.prompt, showFurigana)}</div>
                ${q.promptId ? `<div class="pdf-muted" style="margin-bottom:4px;">🇮🇩 ${esc(q.promptId)}</div>` : ""}
                <div class="pdf-quick-box"><strong>⚡ Kunci Cepat:</strong> <span class="pdf-jp" style="font-size:9pt;">${renderJp(q.quickAnswer, showFurigana)}</span></div>
                ${q.explain ? `<div class="pdf-explain">${renderJp(q.explain, showFurigana)}</div>` : ""}
                <ul class="pdf-opt-list">${optsHtml}</ul>
              </article>
            `);
            return parts.join("");
          })
          .join("")
      : `<div class="pdf-summary-box"><strong>🎉 Tidak ada soal yang salah!</strong> Semua soal pada filter ini dijawab benar.</div>`;

    return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Pembahasan ${esc(safePack.title)} — JFT-Basic N5</title>
  <style>${buildPrintableCss()}</style>
</head>
<body>
  <main class="pdf-doc">
    <header class="pdf-header">
      <div class="pdf-kicker">Minna no Nihongo N5 · Dokumen Pembahasan JFT-Basic Tryout</div>
      <h1 class="pdf-title">${esc(safePack.title)} (${filterMode === "wrong" ? "Filter: Soal Salah Saja" : `Lengkap ${filteredQuestions.length} Soal`})</h1>
      <div class="pdf-meta-line">
        <span>👤 Peserta: <strong>${esc(profileName)}</strong></span>
        <span>📅 Dicetak: ${esc(generatedAt)}</span>
        <span>⏱️ Durasi: ${esc(formatDurationId(safeResult.durationSec))}</span>
        <span>📌 Status: ${esc(safeResult.finishReason || "Selesai")}</span>
      </div>
    </header>

    <section class="pdf-summary-box">
      <div class="pdf-score-row">
        <div>
          <div class="pdf-muted">Skor Skala JFT-Basic (Ambang Lulus ${sc.passScore}/250)</div>
          <div class="pdf-score-main">${sc.scaledScore} / 250</div>
        </div>
        <div style="text-align:right;">
          <span class="pdf-status-pill ${sc.passed ? "is-pass" : "is-fail"}">${sc.passed ? "✓ LULUS STANDAR (≥200)" : "✕ BELUM LULUS (<200)"}</span>
          <div class="pdf-muted" style="margin-top:4px;">Benar Total: <strong>${sc.totalCorrect} / ${sc.totalQuestions} (${sc.rawPct}%)</strong></div>
        </div>
      </div>

      <div class="pdf-sec-grid">
        ${(sc.sections || [])
          .map(
            (s) => `
          <div class="pdf-sec-box">
            <strong>S${s.section}. ${esc(s.title)}</strong> — ${s.correct}/${s.total} benar (${s.pct}%)
          </div>`
          )
          .join("")}
      </div>

      ${
        Array.isArray(sc.weakBabs) && sc.weakBabs.length > 0
          ? `
        <div class="pdf-weak-babs">
          <strong>📌 Rekomendasi Bab untuk Diulang:</strong>
          ${sc.weakBabs.map((w) => `<span class="pdf-weak-chip">Bab ${w.bab} (${w.wrongCount} salah)</span>`).join("")}
        </div>`
          : ""
      }
    </section>

    ${bodyCardsHtml}

    <footer class="pdf-footer">
      Minna no Nihongo N5 · Simulasi JFT-Basic (Bab 1–25) · Dokumen A4 di-generate otomatis tanpa mengubah warna tema.
    </footer>
  </main>
</body>
</html>`;
  }

  let activeModalEl = null;

  function closePreviewModal() {
    if (activeModalEl && activeModalEl.parentNode) {
      activeModalEl.parentNode.removeChild(activeModalEl);
    }
    activeModalEl = null;
    if (typeof document !== "undefined") {
      document.removeEventListener("keydown", onEscKey);
    }
  }

  function onEscKey(ev) {
    if (ev && ev.key === "Escape") closePreviewModal();
  }

  function openPreview(pack, examResult, answersMap, profileName) {
    if (typeof document === "undefined") return;
    closePreviewModal();

    const modalOpts = {
      filterMode: "all",
      showFurigana: true,
      showRomaji: true,
      profileName: profileName || "Peserta N5"
    };

    const modal = document.createElement("div");
    modal.className = "jft-pdf-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Pratinjau Dokumen PDF A4 Pembahasan JFT");

    const wrongCount = ((pack && pack.questions) || []).filter((q) => {
      const picked = answersMap && answersMap[q.uid];
      return !(Number.isInteger(picked) && picked === q.answer);
    }).length;
    const totalCount = ((pack && pack.questions) || []).length;

    modal.innerHTML = `
      <div class="jft-pdf-dialog">
        <div class="jft-pdf-toolbar">
          <div>
            <strong>📄 Pratinjau PDF Pembahasan A4</strong>
            <span class="jft-muted" style="margin-left:8px;">Pilih <em>Save as PDF</em> · Ukuran Kertas <em>A4</em> pada dialog cetak</span>
          </div>
          <div class="jft-pdf-controls">
            <select id="jftPdfFilterSelect" class="jft-pdf-select" aria-label="Filter soal PDF">
              <option value="all">Semua Soal (${totalCount})</option>
              <option value="wrong">Salah Saja (${wrongCount})</option>
            </select>
            <label class="jft-pdf-check"><input type="checkbox" id="jftPdfChkFurigana" checked> Furigana</label>
            <label class="jft-pdf-check"><input type="checkbox" id="jftPdfChkRomaji" checked> Romaji</label>
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftPdfPrint">🖨️ Cetak / Save as PDF (A4)</button>
            <button type="button" class="jft-btn" id="btnJftPdfClose">✕ Tutup</button>
          </div>
        </div>
        <div class="jft-pdf-stage">
          <iframe id="jftPdfPreviewFrame" class="jft-pdf-iframe" title="Pratinjau Dokumen A4"></iframe>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    activeModalEl = modal;

    const frame = modal.querySelector("#jftPdfPreviewFrame");
    const refreshFrame = () => {
      if (!frame) return;
      frame.srcdoc = renderJftPrintableReportHtml(pack, examResult, answersMap, modalOpts);
    };
    refreshFrame();

    const selFilter = modal.querySelector("#jftPdfFilterSelect");
    const chkFuri = modal.querySelector("#jftPdfChkFurigana");
    const chkRoma = modal.querySelector("#jftPdfChkRomaji");
    const btnPrint = modal.querySelector("#btnJftPdfPrint");
    const btnClose = modal.querySelector("#btnJftPdfClose");

    if (selFilter) {
      selFilter.addEventListener("change", () => {
        modalOpts.filterMode = selFilter.value === "wrong" ? "wrong" : "all";
        refreshFrame();
      });
    }
    if (chkFuri) {
      chkFuri.addEventListener("change", () => {
        modalOpts.showFurigana = chkFuri.checked;
        refreshFrame();
      });
    }
    if (chkRoma) {
      chkRoma.addEventListener("change", () => {
        modalOpts.showRomaji = chkRoma.checked;
        refreshFrame();
      });
    }
    if (btnPrint) {
      btnPrint.addEventListener("click", () => {
        if (!frame || !frame.contentWindow) return;
        frame.contentWindow.focus();
        frame.contentWindow.print();
      });
    }
    if (btnClose) btnClose.addEventListener("click", closePreviewModal);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closePreviewModal();
    });
    document.addEventListener("keydown", onEscKey);
  }

  const API = {
    renderJftPrintableReportHtml,
    openPreview,
    closePreviewModal
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
  if (root) {
    root.MNN_JFT_PDF = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
