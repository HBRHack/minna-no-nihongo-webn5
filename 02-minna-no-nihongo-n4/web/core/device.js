/**
 * Deteksi perangkat & aturan routing Desktop vs /mobile/ (paritas N5 v30).
 * HP selalu dipaksa ke /mobile/; Tablet & PC boleh memilih dua mode;
 * /mobile/ membatasi fitur hanya ke 6 tab ringan touch-first.
 */

import { MOBILE_ALLOWED_TABS } from "./config.js";

/**
 * Deteksi profil perangkat (mendukung mock `env` untuk unit testing).
 * @param {{
 *   userAgent?: string,
 *   userAgentDataMobile?: boolean,
 *   maxTouchPoints?: number,
 *   isCoarse?: boolean,
 *   screenWidth?: number,
 *   screenHeight?: number,
 *   isStandalone?: boolean,
 *   navStandalone?: boolean
 * }} [env]
 */
export function detectDeviceProfile(env) {
  const nav = typeof navigator !== "undefined" ? navigator : {};
  const win = typeof window !== "undefined" ? window : {};

  const ua = env?.userAgent !== undefined ? String(env.userAgent) : String(nav.userAgent || "");
  const uaDataMobile =
    env?.userAgentDataMobile !== undefined
      ? Boolean(env.userAgentDataMobile)
      : Boolean(nav.userAgentData && nav.userAgentData.mobile);
  const maxTouchPoints =
    env?.maxTouchPoints !== undefined ? Number(env.maxTouchPoints) : Number(nav.maxTouchPoints || 0);
  const isCoarse =
    env?.isCoarse !== undefined
      ? Boolean(env.isCoarse)
      : Boolean(win.matchMedia && win.matchMedia("(pointer: coarse)").matches);

  const w =
    env?.screenWidth !== undefined
      ? Number(env.screenWidth)
      : Number(win.screen?.width || 9999);
  const h =
    env?.screenHeight !== undefined
      ? Number(env.screenHeight)
      : Number(win.screen?.height || 9999);
  const minScreen = Math.min(w || 9999, h || 9999);

  const isStandalone =
    env?.isStandalone !== undefined
      ? Boolean(env.isStandalone)
      : Boolean(
          (win.matchMedia && win.matchMedia("(display-mode: standalone)").matches) ||
            (env?.navStandalone !== undefined ? env.navStandalone : nav.standalone === true)
        );

  const isPhoneUa =
    uaDataMobile || /iPhone|iPod|Windows Phone|Android.*Mobile|Mobile/i.test(ua);
  const isHardPhone = isPhoneUa || (isCoarse && minScreen <= 640);
  const isIpadDesktopUa = /Macintosh/i.test(ua) && maxTouchPoints > 1;
  const isTablet = !isHardPhone && (/iPad|Tablet|Android/i.test(ua) || isIpadDesktopUa);
  const isIos = /iPhone|iPad|iPod/i.test(ua) || isIpadDesktopUa;

  return {
    isHardPhone,
    isTablet,
    isMobileOrTablet: isHardPhone || isTablet,
    isStandalone,
    isIos
  };
}

/**
 * Menentukan redirect entry Desktop (`/`):
 * - Hard Phone -> selalu paksa `./mobile/` (mengabaikan `?mode=desktop` / storedMode)
 * - Tablet/PC -> hormati `?mode=desktop|mobile` dan preferensi tersimpan
 * @param {{ device: ReturnType<typeof detectDeviceProfile>, search?: string, storedMode?: string | null }} params
 * @returns {{ redirect: string | null, saveMode: "mobile" | "desktop" | null }}
 */
export function resolveDesktopEntryRedirect({ device, search = "", storedMode = null }) {
  if (device?.isHardPhone) {
    return { redirect: "./mobile/", saveMode: "mobile" };
  }

  const params = new URLSearchParams(search || "");
  const qMode = params.get("mode");
  if (qMode === "desktop") {
    return { redirect: null, saveMode: "desktop" };
  }
  if (qMode === "mobile") {
    return { redirect: "./mobile/", saveMode: "mobile" };
  }

  if (storedMode === "desktop") {
    return { redirect: null, saveMode: null };
  }
  if (storedMode === "mobile" || device?.isTablet) {
    return { redirect: "./mobile/", saveMode: null };
  }

  return { redirect: null, saveMode: null };
}

/**
 * Hard Phone tidak diizinkan berpindah ke Versi PC.
 * @param {ReturnType<typeof detectDeviceProfile> | null | undefined} device
 * @returns {boolean}
 */
export function canSwitchToDesktop(device) {
  return !device?.isHardPhone;
}

/**
 * Memastikan hanya 6 tab ringan yang boleh aktif pada /mobile/.
 * @param {unknown} tabId
 * @returns {boolean}
 */
export function isMobileTabAllowed(tabId) {
  return typeof tabId === "string" && MOBILE_ALLOWED_TABS.includes(tabId);
}
