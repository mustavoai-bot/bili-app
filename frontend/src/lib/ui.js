/* Toast va pastdan chiquvchi oyna (sheet) uchun oddiy hodisa kanali. */
const subs = new Set();
export const ui = {
  sheet: null,
  toastMsg: "",
  toastId: 0,
  overlay: null,
  openOverlay(node) { ui.overlay = node; ui.sheet = null; document.body.style.overflow = "hidden"; emit(); },
  closeOverlay() { ui.overlay = null; document.body.style.overflow = ""; emit(); },
  sheetVer: 0,
  openSheet(node) { ui.sheet = node; ui.sheetVer++; emit(); },
  closeSheet() { if (ui.sheet) { ui.sheet = null; emit(); } },
  toast(msg) { ui.toastMsg = String(msg); ui.toastId++; emit(); },
  subscribe(f) { subs.add(f); return () => subs.delete(f); },
};
function emit() { subs.forEach((f) => f()); }

export function haptic() {
  try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { /* yo'q */ }
}
