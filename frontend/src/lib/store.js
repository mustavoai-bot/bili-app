/* Ilova holati: telefonda (localStorage) saqlanadi, Google bilan kirilgan bo'lsa serverga ham. */
import { useSyncExternalStore } from "react";
import { L, LEVELS } from "../data.js";
import { api } from "./api.js";
import { ui } from "./ui.js";
import { confetti } from "./effects.js";

const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const DEF = {
  lang: "uz", anim: !reduce, points: 0, streak: 0, last: "", fav: [], watch: [], cart: {}, orders: [], foodCart: {},
  expenses: [], cal: { day: "", items: [], goal: 2000 }, quizBest: 0, driveBest: 0, gamesWon: 0, read: [], pins: [],
  luck: { day: "", n: 0 }, kq: { day: "", n: 0 }, name: "", city: "tsh",
};

let S = { ...DEF };
try {
  const v = JSON.parse(localStorage.getItem("bili_state") || "null");
  if (v) S = { ...DEF, ...v };
} catch (e) { /* bo'sh */ }

const subs = new Set();
let version = 0;
const emit = () => { version++; subs.forEach((f) => f()); };

export const session = { user: null, googleClientId: "", ready: false };

let saveT = null;
let pendingClaimed = false;
function persist() {
  try { localStorage.setItem("bili_state", JSON.stringify(S)); } catch (e) { /* to'la */ }
  clearTimeout(saveT);
  if (session.user) saveT = setTimeout(flush, 1200);
}
async function flush() {
  if (!session.user) return;
  try {
    await api.put("state", { state: S, name: S.name, claimed: pendingClaimed });
    pendingClaimed = false;
  } catch (e) { /* keyinroq yana urinadi */ }
}

export function getS() { return S; }
/** Holatni o'zgartirish: set(s => { s.points += 5 }) yoki set({lang:"ru"}) */
export function set(fn) {
  const next = structuredClone(S);
  if (typeof fn === "function") fn(next); else Object.assign(next, fn);
  S = next;
  persist();
  emit();
}
export function useS() {
  useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => version);
  return S;
}
export function refresh() { emit(); }

/** Serverdan kelgan holatni qo'shish (kirilganda). Kattaroq qiymatlar saqlanadi. */
export function mergeServer(state, pending) {
  const srv = state && typeof state === "object" ? state : {};
  const merged = { ...DEF, ...srv, ...S };
  merged.points = Math.max(S.points || 0, srv.points || 0) + (pending || 0);
  for (const k of ["fav", "watch", "read", "pins"]) merged[k] = [...new Set([...(srv[k] || []), ...(S[k] || [])])];
  const ids = new Set((S.expenses || []).map((e) => e.id));
  merged.expenses = [...(S.expenses || []), ...(srv.expenses || []).filter((e) => !ids.has(e.id))];
  const nos = new Set((S.orders || []).map((o) => o.no));
  merged.orders = [...(srv.orders || []).filter((o) => !nos.has(o.no)), ...(S.orders || [])];
  merged.quizBest = Math.max(S.quizBest || 0, srv.quizBest || 0);
  merged.driveBest = Math.max(S.driveBest || 0, srv.driveBest || 0);
  merged.gamesWon = Math.max(S.gamesWon || 0, srv.gamesWon || 0);
  if ((srv.last || "") > (S.last || "")) { merged.last = srv.last; merged.streak = srv.streak; }
  if (pending) { pendingClaimed = true; setTimeout(() => ui.toast(`🎁 +${pending} ball: do'st taklifi uchun`), 800); }
  S = merged;
  persist();
  emit();
}

export const t = (k) => (L[S.lang] || L.uz)[k];
export const levelOf = (p) => { let i = 0; while (i < LEVELS.length - 1 && p >= LEVELS[i + 1]) i++; return i; };
export const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function addPoints(n, why) {
  const before = levelOf(S.points);
  set((s) => { s.points += n; });
  if (levelOf(S.points) > before) { confetti(S.anim); ui.toast(`🏅 ${t("lv")[levelOf(S.points)]}!`); }
  else if (why) ui.toast(`+${n} ${t("pts")} · ${why}`);
}

export function claimDaily() {
  const td = dayStr(), yd = dayStr(new Date(Date.now() - 864e5));
  if (S.last === td) return null;
  const streak = S.last === yd ? S.streak + 1 : 1;
  const got = 20 + 10 * Math.min(streak, 7);
  set((s) => { s.streak = streak; s.last = td; });
  addPoints(got);
  return got;
}

export const fmt = (n) => Math.round(n).toLocaleString("ru-RU").replace(/\s|,/g, " ") + " so'm";
export const uzs = (n) => Math.round(n).toLocaleString("ru-RU").replace(/\s|,/g, " ") + " UZS";
export const rand = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
