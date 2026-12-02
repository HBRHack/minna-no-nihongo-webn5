/* Boot Watchdog — pendeteksi gagal boot TANPA auto-reload.
 *
 * Kenapa ada file ini?
 * Service Worker bisa menyajikan aset lama/rusak (mis. app.js versi sebelumnya)
 * sehingga halaman tampil kosong. Dulu watchdog langsung reload otomatis, tetapi
 * itu berbahaya di hosting gratis: reload mendadak menarik request berat dan bisa
 * mengulang loop. Sekarang watchdog hanya menampilkan banner kecil; pemulihan
 * (bersihkan Service Worker + cache + reload) dilakukan HANYA jika pengguna klik.
 *
 * File ini dimuat sebagai script klasik (bukan module) supaya tetap berjalan
 * meski app.js / mobile.js gagal dieksekusi.
 */
(function () {
  "use strict";
  if (window.__N4_BOOT_WATCHDOG__) return;
  window.__N4_BOOT_WATCHDOG__ = true;

  var BOOT_TIMEOUT_MS = 15000;
  var BANNER_ID = "n4BootRecoveryBanner";
  var bannerShown = false;

  function isBooted() {
    return window.__N4_BOOTED__ === true;
  }

  function unregisterWorkers() {
    if (!navigator.serviceWorker || typeof navigator.serviceWorker.getRegistrations !== "function") {
      return Promise.resolve();
    }
    return navigator.serviceWorker
      .getRegistrations()
      .then(function (regs) {
        return Promise.all(regs.map(function (reg) { return reg.unregister(); }));
      })
      .catch(function () {});
  }

  function purgeCaches() {
    if (!window.caches || typeof window.caches.keys !== "function") return Promise.resolve();
    return window.caches
      .keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) { return window.caches.delete(key); }));
      })
      .catch(function () {});
  }

  // Reload hanya dipanggil dari tombol banner (tindakan sadar pengguna).
  function manualHeal() {
    window.__N4_SELF_HEALING__ = true;
    return unregisterWorkers()
      .then(purgeCaches)
      .catch(function () {})
      .then(function () {
        window.location.reload();
      });
  }

  function showRecoveryBanner() {
    if (isBooted() || bannerShown || document.getElementById(BANNER_ID)) return;
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", showRecoveryBanner, { once: true });
      return;
    }
    bannerShown = true;

    var box = document.createElement("div");
    box.id = BANNER_ID;
    box.setAttribute("role", "alert");
    box.style.cssText = [
      "position:fixed",
      "left:50%",
      "bottom:14px",
      "transform:translateX(-50%)",
      "z-index:2147483647",
      "width:min(560px,calc(100vw - 24px))",
      "display:flex",
      "flex-wrap:wrap",
      "align-items:center",
      "gap:10px",
      "padding:12px 14px",
      "border:1px solid #3a4a63",
      "border-radius:12px",
      "background:#141b27",
      "color:#eef2f8",
      "font:13px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif",
      "box-shadow:0 10px 32px rgba(0,0,0,.45)"
    ].join(";");

    var text = document.createElement("span");
    text.style.cssText = "flex:1 1 240px;min-width:180px;";
    text.textContent = "Aplikasi belum selesai dimuat. Tidak ada reload otomatis — klik tombol hanya jika halaman benar-benar kosong.";

    var healBtn = document.createElement("button");
    healBtn.type = "button";
    healBtn.id = "n4RecoveryBtn";
    healBtn.textContent = "Muat ulang & perbaiki";
    healBtn.style.cssText = "border:1px solid #6f9dff;border-radius:9px;background:#6f9dff;color:#0b1020;font:700 12.5px system-ui,sans-serif;padding:8px 12px;cursor:pointer;";

    var dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.id = "n4RecoveryDismiss";
    dismissBtn.textContent = "Tutup";
    dismissBtn.style.cssText = "border:1px solid #3a4a63;border-radius:9px;background:transparent;color:#c9d3e3;font:600 12.5px system-ui,sans-serif;padding:8px 12px;cursor:pointer;";

    healBtn.addEventListener("click", manualHeal);
    dismissBtn.addEventListener("click", function () {
      box.remove();
    });

    box.appendChild(text);
    box.appendChild(healBtn);
    box.appendChild(dismissBtn);
    document.body.appendChild(box);
  }

  // Error resource (script/CSS gagal dimuat) atau error runtime sebelum boot:
  // cukup tampilkan banner, JANGAN reload.
  window.addEventListener(
    "error",
    function (event) {
      if (isBooted()) return;
      var target = event && event.target;
      var isResourceError = target && target !== window && (target.tagName === "SCRIPT" || target.tagName === "LINK");
      var isRuntimeError = !target || target === window;
      if (isResourceError || isRuntimeError) showRecoveryBanner();
    },
    true
  );

  window.addEventListener("unhandledrejection", function () {
    if (!isBooted()) showRecoveryBanner();
  });

  // Jaring pengaman terakhir: resource selesai dimuat tetapi app tidak menandai
  // boot (mis. module lama error saat evaluasi). Banner saja, tanpa reload.
  window.setTimeout(function () {
    if (!isBooted() && document.readyState === "complete") showRecoveryBanner();
  }, BOOT_TIMEOUT_MS);

  // Untuk debugging manual dari console.
  window.__N4_MANUAL_HEAL__ = manualHeal;
})();
