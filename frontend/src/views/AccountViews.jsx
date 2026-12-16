import { useEffect, useReducer, useRef, useState } from "react";
import { BRAND, L, LEVELS } from "../data.js";
import { Empty, Icon, Loading, Star, go } from "../components/ui.jsx";
import { api } from "../lib/api.js";
import { MUS } from "../lib/music.js";
import { levelOf, mergeServer, refresh, session, set, t, useS } from "../lib/store.js";
import { ui } from "../lib/ui.js";
import { Board, MeCard } from "./Home.jsx";
import { Orders } from "./ShopViews.jsx";

/* ---------------- PWA: ilovani o'rnatish ---------------- */
let installEvt = null;
const installSubs = new Set();
if (typeof window !== "undefined") {
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; installSubs.forEach((f) => f()); });
  addEventListener("appinstalled", () => { installEvt = null; installSubs.forEach((f) => f()); ui.toast("✅ bili telefoningizga o'rnatildi!"); });
}
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
export function InstallButton({ cls = "btn g w" }) {
  const [, tick] = useReducer((x) => x + 1, 0);
  useEffect(() => { installSubs.add(tick); return () => installSubs.delete(tick); }, []);
  if (isStandalone()) return null;
  const click = async () => {
    if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; tick(); return; }
    ui.openSheet(<>
      <div className="sh-art" style={{ background: "linear-gradient(135deg,#8b5cff,#ff4d8d)" }}><Star /><b>bili'ni o'rnatish</b></div>
      {isIOS() ? <ol className="steps"><li>Safari'da pastdagi <b>Ulashish</b> (⬆️) tugmasini bosing.</li><li><b>«Bosh ekranga qo'shish»</b> (Add to Home Screen) ni tanlang.</li><li><b>Qo'shish</b> ni bosing — bili ikonkasi telefoningizda paydo bo'ladi.</li></ol>
        : <ol className="steps"><li>Brauzer menyusini (⋮) oching.</li><li><b>«Ilovani o'rnatish»</b> yoki <b>«Bosh ekranga qo'shish»</b> ni tanlang.</li><li>Tasdiqlang — bili oddiy ilova kabi ochiladi.</li></ol>}
    </>);
  };
  return <button className={cls} onClick={click}>📲 Ilovani o'rnatish</button>;
}

/* ---------------- Google bilan kirish ---------------- */
let gsiLoading = null;
function loadGsi() {
  if (window.google && window.google.accounts) return Promise.resolve();
  if (!gsiLoading) gsiLoading = new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  return gsiLoading;
}
export async function onGoogleCredential(resp) {
  try {
    const ref = (() => { try { return localStorage.getItem("bili_ref") || ""; } catch (e) { return ""; } })();
    const r = await api.post("auth/google", { credential: resp.credential, ref });
    session.user = r.user;
    try { localStorage.removeItem("bili_ref"); } catch (e) { /* yo'q */ }
    mergeServer(r.state, r.pending);
    set((s) => { if (!s.name) s.name = r.user.name || ""; });
    ui.closeSheet();
    ui.toast("✅ Xush kelibsiz, " + (r.user.name || r.user.email) + "!");
  } catch (e) { ui.toast("⚠️ Kirib bo'lmadi: " + e.message); }
}
export function GoogleButton() {
  const ref = useRef(null);
  const [state, setState] = useState(session.googleClientId ? "loading" : "off");
  useEffect(() => {
    if (!session.googleClientId) return;
    let alive = true;
    loadGsi().then(() => {
      if (!alive || !ref.current) return;
      window.google.accounts.id.initialize({ client_id: session.googleClientId, callback: onGoogleCredential, ux_mode: "popup" });
      window.google.accounts.id.renderButton(ref.current, { theme: "filled_black", size: "large", shape: "pill", text: "continue_with", width: 300, locale: "uz" });
      setState("ready");
    }).catch(() => alive && setState("err"));
    return () => { alive = false; };
  }, []);
  if (state === "off") return <p className="small mut" style={{ margin: 0 }}>Google orqali kirish hali sozlanmagan (admin GOOGLE_CLIENT_ID ni kiritishi kerak). Hozircha ma'lumotlaringiz shu qurilmada saqlanadi.</p>;
  if (state === "err") return <p className="small mut" style={{ margin: 0 }}>Google xizmati yuklanmadi. Internetni tekshiring.</p>;
  return <div ref={ref} style={{ display: "flex", justifyContent: "center", minHeight: 44 }} />;
}
async function logout() {
  try { await api.post("auth/logout"); } catch (e) { /* baribir chiqamiz */ }
  session.user = null;
  try { window.google && window.google.accounts.id.disableAutoSelect(); } catch (e) { /* yo'q */ }
  refresh(); ui.toast("Hisobdan chiqildi");
}
function LoginPanel() {
  const S = useS();
  const u = session.user;
  if (u) return (
    <div className="panel"><div className="row">{u.picture ? <img src={u.picture} alt="" width="46" height="46" style={{ borderRadius: "50%" }} referrerPolicy="no-referrer" /> : <div className="lvl">{(u.name || "?")[0]}</div>}
      <div className="grow"><b>{u.name || "—"}</b><br /><small className="mut">{u.email}</small></div><button className="btn sm" onClick={logout}>Chiqish</button></div>
      <p className="small mut" style={{ margin: "10px 0 0" }}>✅ Ballar, buyurtmalar va sozlamalar akkauntingizda saqlanadi: istalgan qurilmadan kirsangiz ham joyida turadi.</p></div>
  );
  return (
    <div className="panel" style={{ textAlign: "center" }}><h3>Google bilan kiring</h3>
      <p className="small mut">Kirsangiz, ballaringiz va buyurtmalaringiz yo'qolmaydi, reytingda qatnashasiz{S.points ? ` (hozirgi ${S.points} ball saqlanadi)` : ""}.</p><GoogleButton /></div>
  );
}

/* ---------------- Do'st taklif qilish ---------------- */
export function inviteSheet() {
  const u = session.user;
  const link = location.origin + "/" + (u ? "?ref=" + u.ref : "");
  ui.openSheet(<>
    <div className="sh-art" style={{ background: "linear-gradient(135deg,#2f8cff,#8e3cff)" }}><Star /><b>Do'stlaringizni taklif qiling</b></div>
    <p>{u ? "Havola orqali kirgan har bir do'st uchun siz +50, do'stingiz +20 ball oladi." : "Havolani do'stlaringizga yuboring. Ball olish uchun avval Google bilan kiring."}</p>
    <div className="panel" style={{ wordBreak: "break-all", fontSize: 13 }}>{link}</div>
    <button className="btn p w" onClick={() => navigator.clipboard.writeText(link).then(() => ui.toast(t("copied")), () => ui.toast(link))}>🔗 Havolani nusxalash</button>
    {navigator.share ? <button className="btn w" onClick={() => navigator.share({ title: BRAND, text: "bili — kino, ob-havo, valyuta, o'yinlar va taom bitta ilovada!", url: link }).catch(() => {})}>📤 Ulashish</button> : null}
    <a className="btn w" style={{ textDecoration: "none" }} href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("bili — kino, o'yinlar, do'kon va taom: hammasi bitta ilovada!")}`} target="_blank" rel="noopener">✈️ Telegram orqali yuborish</a>
  </>);
}

/* ---------------- Profil ---------------- */
const ACH = [["Birinchi sovg'a", (S) => !!S.last], ["7 kun ketma-ket", (S) => S.streak >= 7], ["Viktorinada 10+ to'g'ri", (S) => S.quizBest >= 10], ["Haydovchilik testidan o'tdi", (S) => S.driveBest >= 8], ["Birinchi buyurtma", (S) => S.orders.length > 0], ["5 ta kino ro'yxatda", (S) => S.watch.length >= 5], ["Xotira o'yinida g'alaba", (S) => S.gamesWon > 0], ["2 ta hikoya o'qildi", (S) => S.read.length >= 2], ["Kumush daraja", (S) => S.points >= 1000]];
function NameSheet() {
  const S = useS();
  const [n, setN] = useState(S.name);
  return <><h3>Ismingiz</h3><form onSubmit={(e) => { e.preventDefault(); if (n.trim().length >= 2) { set({ name: n.trim().slice(0, 30) }); ui.closeSheet(); } }}><input className="in" maxLength={30} value={n} onChange={(e) => setN(e.target.value)} /><button className="btn p w" type="submit">Saqlash</button></form></>;
}
function useLook() {
  const [look, setLook] = useState(() => { try { return { mode: "auto", ga: 0.35, ...JSON.parse(localStorage.getItem("zr_look") || "{}") }; } catch (e) { return { mode: "auto", ga: 0.35 }; } });
  const upd = (o) => { const n = { ...look, ...o }; setLook(n); try { localStorage.setItem("zr_look", JSON.stringify(n)); } catch (e) { /* to'la */ } window.dispatchEvent(new Event("bili-look")); };
  return [look, upd];
}
export function Profile() {
  const S = useS();
  const li = levelOf(S.points);
  const [look, setLook] = useLook();
  return (
    <>
      <LoginPanel />
      <MeCard />
      <div className="stat"><div><b>{S.orders.length}</b><small>buyurtma</small></div><div><b>{S.quizBest}</b><small>viktorina rekord</small></div><div><b>{S.watch.length}</b><small>kino ro'yxatda</small></div></div>
      <InstallButton />
      <h2>Yutuqlar<small>{ACH.filter((a) => a[1](S)).length}/{ACH.length}</small></h2>
      <div className="panel">{ACH.map(([n, f]) => { const ok = f(S); return <div key={n} className="ach"><span className={`dot ${ok ? "y" : ""}`}>{ok ? "✓" : "·"}</span><span>{n}</span></div>; })}</div>
      <h2>Darajalar</h2>
      <div className="panel">{t("lv").map((n, i) => <div key={n} className="ach"><span className={`dot ${i <= li ? "y" : ""}`}>{i + 1}</span><span className="grow">{n}</span><small className="mut">{LEVELS[i]} ball</small></div>)}
        <p className="small mut" style={{ margin: "10px 0 0" }}>Ball yig'ish: kunlik sovg'a, viktorina, test, o'yin, buyurtma, do'st taklifi.</p></div>
      {S.orders.length ? <><h2>Buyurtmalarim</h2><Orders /></> : null}
      <Board />
      <h2>Sozlamalar</h2>
      <div className="panel">
        <div className="row"><span className="grow">Til</span>{Object.keys(L).map((l) => <button key={l} className={`chip ${S.lang === l ? "on" : ""}`} onClick={() => set({ lang: l })}>{l.toUpperCase()}</button>)}</div>
        <div className="row" style={{ marginTop: 10 }}><span className="grow">Fon animatsiyasi</span><button className={`chip ${S.anim ? "on" : ""}`} onClick={() => { set({ anim: !S.anim }); ui.toast(!S.anim ? t("animOn") : t("animOff")); }}>{S.anim ? "Yoqilgan" : "O'chiq"}</button></div>
        <div className="row" style={{ marginTop: 10 }}><span className="grow">Ismingiz: <b>{S.name || "—"}</b></span><button className="chip" onClick={() => ui.openSheet(<NameSheet />)}>O'zgartirish</button></div>
        <div className="row" style={{ marginTop: 10 }} data-mus="1"><span className="grow">Bayram musiqasi</span><button className={`chip ${MUS.on ? "on" : ""}`} onClick={() => { MUS.set(!MUS.on); refresh(); }}>{MUS.on ? "Yoqilgan" : "O'chiq"}</button></div>
        {session.user && session.user.admin ? <button className="btn w" onClick={() => go("admin")}><Icon id="admin" c="currentColor" /> Admin panel</button> : null}
      </div>
      <h2>Ko'rinish</h2>
      <div className="panel"><div className="seg" role="group" aria-label="Mavzu">{[["auto", "Avto"], ["light", "☀️ Yorug'"], ["dark", "🌙 Qorong'u"]].map(([k, l]) => <button key={k} type="button" className={look.mode === k ? "on" : ""} onClick={() => setLook({ mode: k })}>{l}</button>)}</div>
        <div className="row" style={{ margin: "16px 0 8px" }}><b className="grow">Liquid Glass</b><small className="mut">{look.ga < 0.2 ? "Shaffof" : look.ga > 0.7 ? "Tusli" : "O'rtacha"}</small></div>
        <input className="gl" type="range" min="0" max="1" step="0.05" value={look.ga} onChange={(e) => setLook({ ga: +e.target.value })} aria-label="Shisha shaffofligi" /></div>
    </>
  );
}

/* ---------------- Bonus va reyting ---------------- */
export function Account() {
  const S = useS();
  const u = session.user;
  return (
    <>
      <MeCard />
      {!u ? <LoginPanel /> : <div className="stat"><div><b>{S.points}</b><small>ball</small></div><div><b>{u.referrals || 0}</b><small>taklif qilgan do'st</small></div><div><b>{S.streak}</b><small>kunlik seriya</small></div></div>}
      <h2>👥 Do'stlarni taklif qilish</h2>
      <div className="panel"><p style={{ margin: "0 0 10px" }}>Har bir yangi do'st uchun siz <b>+50</b>, do'stingiz <b>+20</b> ball oladi.</p><button className="btn p w" onClick={inviteSheet}>📤 Taklif havolasi</button></div>
      <Board />
      <p className="note">Ballar viktorina, o'yinlar, kunlik sovg'a, buyurtma va do'stlar uchun beriladi.</p>
    </>
  );
}

/* ---------------- Admin panel ---------------- */
const OST = [["new", "Yangi"], ["cooking", "Tayyorlanmoqda"], ["way", "Yo'lda"], ["done", "Yetkazildi"], ["cancel", "Bekor"]];
export function Admin() {
  const [d, setD] = useState(null);
  const [txt, setTxt] = useState("");
  const load = () => api.get("admin/summary").then(setD).catch((e) => setD({ _err: e.status === 403 ? "Bu sahifa faqat adminlar uchun." : "Ma'lumot olinmadi." }));
  useEffect(() => { load(); }, []);
  if (!session.user) return <Empty>Admin panelga kirish uchun Profil bo'limida Google bilan kiring.</Empty>;
  if (!d) return <Loading />;
  if (d._err) return <Empty>{d._err}</Empty>;
  const post = async () => { if (!txt.trim()) return; await api.post("admin/news", { text: txt.trim() }); setTxt(""); ui.toast("✅ E'lon qilindi: hamma ko'radi"); load(); };
  const del = async (id) => { await api.del("admin/news/" + id); ui.toast("O'chirildi"); load(); };
  const st = async (id, s) => { await api.post("admin/order/" + id, { status: s }); load(); };
  const when = (x) => new Date(x).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short" });
  return (
    <>
      <div className="stat"><div><b>{d.stats.users}</b><small>foydalanuvchi</small></div><div><b>{d.stats.orders}</b><small>buyurtma</small></div><div><b>{d.stats.ordersToday}</b><small>bugun</small></div></div>
      {!d.telegram ? <div className="panel">⚠️ Serverda TELEGRAM_BOT_TOKEN kiritilmagan: buyurtmalar Telegram'ga kelmaydi, faqat shu yerda ko'rinadi.</div> : null}
      <div className="panel"><h3>Yangilik e'lon qilish</h3><p className="small mut">E'lon barcha foydalanuvchilarga "Eng so'nggi" blokida ko'rinadi.</p>
        <textarea className="in" maxLength={400} placeholder="Masalan: Yangi kino qo'shildi, kodi 1017" value={txt} onChange={(e) => setTxt(e.target.value)} /><button className="btn p w" onClick={post}>E'lon qilish</button></div>
      <h2>Buyurtmalar<small>{d.orders.length}</small></h2>
      <div className="list">{d.orders.length ? d.orders.map((o) => (
        <div key={o.id} className="li" style={{ alignItems: "flex-start" }}><div className="grow"><b>#{o.no} · {o.name} · {o.phone}</b><small>{o.items.map((i) => i.n + " × " + i.q).join(", ")}</small><br /><small>📍 {o.address} · {when(o.at)}</small>
          <div className="price">{o.total.toLocaleString("ru-RU")} so'm · {o.pay}</div>
          <select className="in" style={{ height: 38, marginTop: 6 }} value={o.status} onChange={(e) => st(o.id, e.target.value)}>{OST.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div></div>)) : <div className="empty">Hali buyurtma yo'q</div>}</div>
      <h2>Adminga xabarlar<small>{d.messages.length}</small></h2>
      <div className="list">{d.messages.length ? d.messages.map((m, i) => <div key={i} className="li"><div className="grow"><b>{m.text}</b><small>{m.who} · {when(m.at)}</small></div></div>) : <div className="empty">Xabar yo'q</div>}</div>
      <h2>Reklama so'rovlari<small>{d.ads.length}</small></h2>
      <div className="list">{d.ads.length ? d.ads.map((a, i) => <div key={i} className="li"><div className="grow"><b>{a.biz} · {a.phone}</b><small>{a.what} · {a.format} · {when(a.at)}</small></div></div>) : <div className="empty">Hali so'rov yo'q</div>}</div>
      <h2>E'lonlar<small>{d.news.length}</small></h2>
      <div className="list">{d.news.length ? d.news.map((n) => <div key={n.id} className="li"><div className="grow"><b>{n.text}</b><small>{when(n.at)}</small></div><button className="btn sm" onClick={() => del(n.id)}>O'chirish</button></div>) : <div className="empty">Hali e'lon yo'q</div>}</div>
      <p className="note">To'liq boshqaruv (foydalanuvchilar, eksport): <a href="/django-admin/" style={{ color: "inherit" }}>/django-admin/</a></p>
    </>
  );
}
