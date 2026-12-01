/* Route Guard sinkron sebelum body paint — mengarahkan HP secara strict ke ./mobile/
 * (termasuk bila menyalakan Desktop Site atau ?mode=desktop) sambil mengizinkan Tablet/PC 2 mode.
 */
(function () {
  try {
    var ua = navigator.userAgent || "";
    var isCoarse = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    var minScreen = window.screen ? Math.min(window.screen.width || 9999, window.screen.height || 9999) : 9999;
    var isPhoneUa = !!(
      (navigator.userAgentData && navigator.userAgentData.mobile) ||
      /iPhone|iPod|Windows Phone|Android.*Mobile|Mobile/i.test(ua)
    );
    var isHardPhone = isPhoneUa || (isCoarse && minScreen <= 640);
    var isIpadDesktopUa = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
    var isTablet = !isHardPhone && (/iPad|Tablet|Android/i.test(ua) || isIpadDesktopUa);
    var uiKey = "mnn_n4_ui_mode";

    if (isHardPhone) {
      localStorage.setItem(uiKey, "mobile");
      window.location.replace("./mobile/" + (window.location.hash || ""));
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var qMode = params.get("mode");
    if (qMode === "desktop" || qMode === "mobile") {
      localStorage.setItem(uiKey, qMode);
      params.delete("mode");
      var qs = params.toString();
      var cleanUrl = window.location.pathname + (qs ? "?" + qs : "") + (window.location.hash || "");
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", cleanUrl);
      }
    }
    var pref = localStorage.getItem(uiKey);
    if (pref === "desktop") return;
    if (pref === "mobile" || isTablet) {
      window.location.replace("./mobile/" + (window.location.hash || ""));
    }

    // Jika halaman PC dipulihkan dari bfcache saat preferensi sudah pindah ke mobile, sinkronkan otomatis
    window.addEventListener("pageshow", function (ev) {
      if (!ev || !ev.persisted) return;
      try {
        if (localStorage.getItem(uiKey) === "mobile") {
          window.location.replace("./mobile/" + (window.location.hash || ""));
        }
      } catch (err) {
        // ignore
      }
    });
  } catch (e) {
    // Abaikan jika storage diblokir
  }
})();
