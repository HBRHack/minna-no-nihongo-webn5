/* Pre-paint theme bootstrap untuk Desktop dan /mobile/ (bebas inline script). */
(function () {
  try {
    var t = localStorage.getItem("mnn_n4_theme_mode_v1");
    if (t === "light" || t === "dark") {
      document.documentElement.setAttribute("data-theme", t);
    }
  } catch (e) {
    // Abaikan jika storage tidak tersedia
  }
})();
