import { useEffect, useState } from "react";
import { DOCS, FAQ, FOODS, RECIPES } from "../data.js";
import { Empty, Icon, Ring, Star } from "../components/ui.jsx";
import { api } from "../lib/api.js";
import { speak, stopSpeak } from "../lib/effects.js";
import { dayStr, fmt, getS, set, t, useS } from "../lib/store.js";
import { ui } from "../lib/ui.js";

/* ---------------- Retseptlar ---------------- */
function RecipeSheet({ i }) {
  const r = RECIPES[i];
  useEffect(() => () => stopSpeak(), []);
  const txt = r.n + ". Masalliqlar: " + r.ing.join(", ") + ". Tayyorlash: " + r.st.join(" ");
  return (
    <>
      <div className="sh-art" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><Star /><b>{r.n}</b></div><p className="mut">{r.t}</p>
      <h3>Masalliqlar</h3><ul className="steps">{r.ing.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3 style={{ marginTop: 12 }}>Tayyorlash</h3><ol className="steps">{r.st.map((x) => <li key={x}>{x}</li>)}</ol>
      <button className="btn w" onClick={() => speak(txt, getS().lang) || ui.toast("Ovozli o'qish bu brauzerda yo'q")}>🔊 Ovozda o'qish</button>
    </>
  );
}
export function Recipes() {
  return (
    <div className="list">{RECIPES.map((r, i) => (
      <button key={r.n} className="li" onClick={() => ui.openSheet(<RecipeSheet i={i} />)}><div className="ic" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><Icon id="recipes" /></div>
        <div className="grow"><b>{r.n}</b><small>{r.t}</small></div><span className="mut">›</span></button>))}</div>
  );
}

/* ---------------- Kaloriya ---------------- */
function calToday(S) { return S.cal.day === dayStr() ? S.cal : { ...S.cal, day: dayStr(), items: [] }; }
function addCal(name, kcal) {
  kcal = Math.round(+kcal); if (!(kcal > 0)) return false;
  set((s) => { if (s.cal.day !== dayStr()) { s.cal.day = dayStr(); s.cal.items = []; } s.cal.items.push([String(name).slice(0, 40), kcal]); });
  return true;
}
export function Calories() {
  const S = useS();
  const c = calToday(S), sum = c.items.reduce((a, x) => a + x[1], 0), fr = sum / c.goal;
  const [n, setN] = useState(""), [k, setK] = useState("");
  return (
    <>
      <div className="panel" style={{ textAlign: "center" }}><Ring fr={fr} col={fr > 1 ? "#ff7a1f" : "#3ef0a0"}><b>{sum}</b><small className="mut">/ {c.goal} kkal</small></Ring>
        <div className="row" style={{ justifyContent: "center" }}><span className="small mut">Kunlik maqsad:</span>
          <input className="in" inputMode="numeric" defaultValue={c.goal} style={{ width: 110, height: 40 }} onBlur={(e) => { const g = parseInt(e.target.value, 10); if (g >= 800 && g <= 6000) set((s) => { s.cal.goal = g; }); }} /></div></div>
      <h2>Tez qo'shish</h2>
      <div className="chips" style={{ flexWrap: "wrap", overflow: "visible", margin: 0, padding: 0 }}>{FOODS.map(([fn, kk]) => <button key={fn} className="chip" onClick={() => { addCal(fn, kk); ui.toast(`+${kk} kkal`); }}>{fn} · {kk}</button>)}</div>
      <div className="panel"><form className="row" onSubmit={(e) => { e.preventDefault(); if (addCal(n || "Taom", k)) { setN(""); setK(""); } else ui.toast("Kaloriyani kiriting"); }}>
        <input className="in grow" maxLength={40} placeholder="Taom nomi" value={n} onChange={(e) => setN(e.target.value)} />
        <input className="in" inputMode="numeric" placeholder="kkal" style={{ width: 90 }} value={k} onChange={(e) => setK(e.target.value)} /><button className="btn p" type="submit">+</button></form></div>
      <h2>Bugun</h2>
      <div className="list">{c.items.length ? c.items.map(([nm, kc], i) => <div key={i} className="li"><div className="grow"><b>{nm}</b></div><span className="price">{kc} kkal</span>
        <button className="btn sm" onClick={() => set((s) => { s.cal.items.splice(i, 1); })} aria-label="O'chirish">✕</button></div>) : <div className="empty">Hali hech narsa qo'shilmagan</div>}</div>
      <p className="note">Kaloriya qiymatlari taxminiy. Ovqatlanish bo'yicha maslahat uchun shifokorga murojaat qiling.</p>
    </>
  );
}

/* ---------------- Xarajatlar ---------------- */
const ECATS = { food: ["Oziq-ovqat", "#ffb21c"], transport: ["Transport", "#2f8cff"], home: ["Uy-ro'zg'or", "#15c9a4"], comm: ["Aloqa, internet", "#8e3cff"], health: ["Sog'liq", "#ff3d8b"], fun: ["Dam olish", "#ff7a1f"], other: ["Boshqa", "#a9b8d6"] };
export function Expenses() {
  const S = useS();
  const [a, setA] = useState(""), [cat, setCat] = useState("food"), [note, setNote] = useState("");
  const d = new Date();
  const m = S.expenses.filter((e) => { const x = new Date(e.at); return x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear(); });
  const total = m.reduce((s, e) => s + e.amount, 0), td = m.filter((e) => dayStr(new Date(e.at)) === dayStr()).reduce((s, e) => s + e.amount, 0);
  const by = Object.keys(ECATS).map((k) => [k, m.filter((e) => e.cat === k).reduce((s, e) => s + e.amount, 0)]).filter((x) => x[1] > 0).sort((x, y) => y[1] - x[1]);
  const mx = by.length ? by[0][1] : 1;
  const add = (e) => {
    e.preventDefault(); const amount = Math.round(+a.replace(/\D/g, ""));
    if (!(amount > 0)) { ui.toast("Summani kiriting"); return; }
    set((s) => { s.expenses.push({ id: Date.now() + "" + Math.random().toString(36).slice(2, 6), amount, cat, note: note.slice(0, 60), at: Date.now() }); });
    setA(""); setNote(""); ui.toast(t("added"));
  };
  return (
    <>
      <div className="stat"><div><b>{fmt(total).replace(" so'm", "")}</b><small>shu oy, so'm</small></div><div><b>{fmt(td).replace(" so'm", "")}</b><small>bugun, so'm</small></div><div><b>{m.length}</b><small>yozuv</small></div></div>
      <div className="panel"><h3>Xarajat qo'shish</h3><form onSubmit={add} noValidate>
        <div className="row"><input className="in grow" inputMode="numeric" placeholder="Summa, so'm" value={a} onChange={(e) => setA(e.target.value)} />
          <select className="in" style={{ width: "46%" }} value={cat} onChange={(e) => setCat(e.target.value)}>{Object.entries(ECATS).map(([k, [n]]) => <option key={k} value={k}>{n}</option>)}</select></div>
        <input className="in" maxLength={60} placeholder="Izoh (ixtiyoriy)" style={{ marginTop: 8 }} value={note} onChange={(e) => setNote(e.target.value)} /><button className="btn p w" type="submit">Qo'shish</button></form></div>
      {by.length ? <><h2>Toifalar bo'yicha</h2><div className="panel">{by.map(([k, v]) => <div key={k} className="hbar"><span>{ECATS[k][0]}</span><span className="t"><i style={{ width: (v / mx) * 100 + "%", background: ECATS[k][1] }} /></span><span>{fmt(v)}</span></div>)}</div></> : null}
      <h2>Oxirgi yozuvlar</h2>
      <div className="list">{S.expenses.length ? S.expenses.slice().reverse().slice(0, 20).map((e) => (
        <div key={e.id} className="li"><div className="ic" style={{ background: ECATS[e.cat][1] + "33" }}><Icon id="expenses" c={ECATS[e.cat][1]} /></div>
          <div className="grow"><b>{fmt(e.amount)}</b><small>{ECATS[e.cat][0]}{e.note ? " · " + e.note : ""} · {new Date(e.at).toLocaleDateString("ru-RU")}</small></div>
          <button className="btn sm" onClick={() => set((s) => { s.expenses = s.expenses.filter((x) => x.id !== e.id); })} aria-label="O'chirish">✕</button></div>)) : <div className="empty">Hali yozuv yo'q</div>}</div>
    </>
  );
}

/* ---------------- Hujjatlar ---------------- */
export function Documents() {
  const [dc, setDc] = useState(null);
  if (!dc) return (
    <><p className="mut">Namunani tanlang, maydonlarni to'ldiring: tayyor hujjat matni chiqadi, nusxalab chop etasiz.</p>
      <div className="list">{DOCS.map((d, i) => <button key={d.id} className="li" onClick={() => setDc({ i, v: {}, out: "" })}><div className="ic" style={{ background: "linear-gradient(135deg,#5a6b8c,#a9b8d6)" }}><Icon id="documents" /></div><div className="grow"><b>{d.n}</b></div><span className="mut">›</span></button>)}</div></>
  );
  const d = DOCS[dc.i];
  const make = (e) => { e.preventDefault(); const v = {}; d.f.forEach(([k]) => { v[k] = (dc.v[k] || "").trim() || "________"; }); setDc({ ...dc, out: d.tpl(v) }); };
  return (
    <>
      <div className="panel"><h3>{d.n}</h3><form onSubmit={make} noValidate>{d.f.map(([k, lb]) => (
        <div key={k}><label className="lb" htmlFor={"df_" + k}>{lb}</label><input className="in" id={"df_" + k} value={dc.v[k] || ""} onChange={(e) => setDc({ ...dc, v: { ...dc.v, [k]: e.target.value } })} /></div>))}
        <button className="btn p w" type="submit">Hujjatni tayyorlash</button></form></div>
      {dc.out ? <><div className="doc">{dc.out}</div><button className="btn g w" onClick={() => navigator.clipboard.writeText(dc.out).then(() => ui.toast(t("copied")), () => ui.toast("Matnni belgilab nusxalang"))}>Nusxalash</button></> : null}
      <button className="btn w" onClick={() => setDc(null)}>‹ Namunalar</button>
    </>
  );
}

/* ---------------- Reklama ---------------- */
export function Ads() {
  const [f, setF] = useState({ business: "", phone: "", what: "", format: "Banner" });
  const [msg, setMsg] = useState("");
  const send = async (e) => {
    e.preventDefault();
    if (f.business.trim().length < 2 || f.phone.replace(/\D/g, "").length < 9) { setMsg("Biznes nomi va telefonni kiriting"); return; }
    try { await api.post("adreq", f); ui.toast("✅ So'rov yuborildi! Siz bilan bog'lanamiz."); setF({ business: "", phone: "", what: "", format: "Banner" }); setMsg(""); }
    catch (x) { setMsg("⚠️ Yuborib bo'lmadi, qayta urinib ko'ring."); }
  };
  return (
    <>
      <div className="panel" style={{ background: "linear-gradient(135deg,#1a1f5c,#5a6cff)", border: 0 }}><h3>Saytda reklama joylash</h3><p style={{ margin: 0 }}>Mahalliy biznesingizni minglab foydalanuvchiga ko'rsating: bosh sahifadagi banner, "Eng so'nggi" bloki yoki bo'lim ichida.</p></div>
      <div className="panel"><form onSubmit={send} noValidate>
        <label className="lb" htmlFor="adb">Biznes nomi</label><input className="in" id="adb" maxLength={60} value={f.business} onChange={(e) => setF({ ...f, business: e.target.value })} />
        <label className="lb" htmlFor="adp">Telefon</label><input className="in" id="adp" type="tel" inputMode="tel" maxLength={20} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        <label className="lb" htmlFor="adw">Nima reklama qilinadi</label><input className="in" id="adw" maxLength={120} value={f.what} onChange={(e) => setF({ ...f, what: e.target.value })} />
        <label className="lb">Format</label><div className="row wrap">{["Banner", "E'lon", "Bo'lim ichida"].map((x) => <button type="button" key={x} className={`chip ${f.format === x ? "on" : ""}`} onClick={() => setF({ ...f, format: x })}>{x}</button>)}</div>
        <p style={{ color: "#ff7a9a", fontWeight: 700, minHeight: 22, margin: "8px 0 0" }}>{msg}</p><button className="btn p w" type="submit">So'rov yuborish</button></form></div>
    </>
  );
}

/* ---------------- Yordam ---------------- */
export function Help() {
  const [txt, setTxt] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async () => {
    if (txt.trim().length < 3) { ui.toast("Xabarni yozing"); return; }
    setBusy(true);
    try { await api.post("message", { text: txt.trim() }); setTxt(""); ui.toast("✅ Yuborildi! Admin tez orada javob beradi."); }
    catch (x) { ui.toast("⚠️ Yuborib bo'lmadi"); }
    setBusy(false);
  };
  return (
    <>
      <div className="list">{FAQ.map(([q, a], i) => <details key={q} className="panel faq" open={i === 0}><summary><b>{q}</b></summary><p style={{ margin: "8px 0 0" }}>{a}</p></details>)}</div>
      <h2>✉️ Adminga yozish</h2>
      <div className="panel"><textarea className="in" rows={4} maxLength={2000} placeholder="Savol, taklif yoki muammo… Javob olishni istasangiz, telefon raqamingizni ham yozing." style={{ width: "100%", resize: "vertical" }} value={txt} onChange={(e) => setTxt(e.target.value)} />
        <button className="btn p w" style={{ marginTop: 10 }} disabled={busy} onClick={send}>Yuborish</button></div>
    </>
  );
}

