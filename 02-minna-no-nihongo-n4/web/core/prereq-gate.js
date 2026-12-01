/**
 * Gerbang Prasyarat Awal (Sekali Saja) sebelum menyentuh materi N4.
 * Memastikan pengguna telah mempelajari N5; jika belum, mengarahkan ke minna-no-nihongo-n5.netlify.app.
 */

import { N5_PREREQ_URL, STORAGE_KEYS } from "./config.js";

export function hasAcceptedN5Prereq(storage) {
  try {
    return storage?.getItem?.(STORAGE_KEYS.PREREQ_ACK) === "1";
  } catch {
    return false;
  }
}

export function acceptN5Prereq(storage) {
  if (!storage || typeof storage.setItem !== "function") {
    return { ok: false, errorCode: "STORAGE_ERROR", message: "Penyimpanan lokal tidak tersedia." };
  }
  try {
    storage.setItem(STORAGE_KEYS.PREREQ_ACK, "1");
    return { ok: true };
  } catch (err) {
    const isQuota =
      err?.name === "QuotaExceededError" ||
      err?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      err?.code === 22 ||
      err?.code === 1014;
    return {
      ok: false,
      errorCode: isQuota ? "QUOTA_EXCEEDED" : "STORAGE_ERROR",
      message: isQuota
        ? "Kuota localStorage penuh! Segera unduh Backup JSON agar progres terbaru tidak hilang."
        : "Gagal menyimpan konfirmasi prasyarat N5."
    };
  }
}

export function mountN5PrereqGate({
  storage,
  doc = globalThis.document,
  win = globalThis.window,
  onPersistError
} = {}) {
  if (!doc || hasAcceptedN5Prereq(storage)) return { shown: false };
  if (doc.getElementById("n5PrereqGate")) return { shown: true };

  const backdrop = doc.createElement("div");
  backdrop.id = "n5PrereqGate";
  backdrop.className = "prereq-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-labelledby", "n5PrereqTitle");

  backdrop.innerHTML = `
    <div class="prereq-card">
      <div class="prereq-badge">⚠️ Peringatan Awal Sekali Saja</div>
      <h2 id="n5PrereqTitle" class="prereq-title">Sudah Pelajari &amp; Paham Materi N5 Sebelumnya?</h2>
      <p class="prereq-body">
        Studio ini berisi materi lanjutan <strong>Minna no Nihongo II (JLPT N4 · Bab 26–50)</strong>.
        Sebelum menyentuh materi N4, pastikan Anda sudah mempelajari dan memahami dasar-dasar
        <strong>JLPT N5 (Bab 1–25)</strong>.
      </p>
      <div class="prereq-actions">
        <button type="button" class="prereq-btn-primary" id="btnPrereqConfirm">
          ✅ Sudah Paham, Lanjut ke N4
        </button>
        <button type="button" class="prereq-btn-secondary" id="btnPrereqGoN5">
          📚 Belum Paham, Buka N5 (minna-no-nihongo-n5.netlify.app)
        </button>
      </div>
    </div>
  `;

  doc.body.appendChild(backdrop);

  backdrop.querySelector("#btnPrereqConfirm")?.addEventListener("click", () => {
    const res = acceptN5Prereq(storage);
    if (res && !res.ok && typeof onPersistError === "function") onPersistError(res);
    backdrop.remove();
  });

  backdrop.querySelector("#btnPrereqGoN5")?.addEventListener("click", () => {
    if (win?.location) win.location.href = N5_PREREQ_URL;
  });

  return { shown: true };
}
