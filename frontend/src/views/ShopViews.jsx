import { useState } from "react";
import { CITY, PCATS, PRODUCTS, RESTS } from "../data.js";
import { Empty, Icon, Star, go } from "../components/ui.jsx";
import { api } from "../lib/api.js";
import { confetti } from "../lib/effects.js";
import { addPoints, fmt, getS, set, t, useS, uzs } from "../lib/store.js";
import { session } from "../lib/store.js";
import { ui } from "../lib/ui.js";

function addToCart(id, n) {
  const p = PRODUCTS.find((x) => x.id === id); if (!p) return;
  const had = getS().cart[id] || 0;
  set((s) => { s.cart[id] = (s.cart[id] || 0) + n; if (s.cart[id] <= 0) delete s.cart[id]; });
  if (n > 0 && !had) ui.toast(t("added") + ": " + p.n);
}
function Qty({ q, onDec, onInc }) {
  return <div className="qty"><button onClick={onDec} aria-label="Kamaytirish">−</button><span>{q}</span><button onClick={onInc} aria-label="Ko'paytirish">+</button></div>;
}
function ProdRow({ p }) {
  const S = useS();
  const q = S.cart[p.id] || 0;
  return (
    <div className="li"><div className="ic" style={{ background: p.c + "2a", color: p.c }}><Icon id={p.ic} c={p.c} /></div>
      <div className="grow"><b>{p.n}</b><small>{p.s}</small><div className="price">{p.est ? "~" : ""}{fmt(p.p)}</div></div>
      {q ? <Qty q={q} onDec={() => addToCart(p.id, -1)} onInc={() => addToCart(p.id, 1)} /> : <button className="btn sm p" onClick={() => addToCart(p.id, 1)}>Savatga</button>}</div>
  );
}
export const prodRow = (p) => <ProdRow key={p.id} p={p} />;

export function Store({ perfume }) {
  const S = useS();
  const cat = perfume ? "perfume" : S.storeCat || "all";
  const list = PRODUCTS.filter((p) => (cat === "all" ? p.cat !== "perfume" : p.cat === cat));
  return (
    <>
      {perfume ? <div className="panel" style={{ background: "linear-gradient(135deg,#3a1a0c,#b8692e)", border: 0 }}><h3>Asl parfyumlar</h3><p className="small" style={{ margin: 0 }}>Har bir atir sertifikat bilan. Yoqmasa, 14 kun ichida qaytarish mumkin.</p></div>
        : <><div className="panel" style={{ background: "linear-gradient(135deg,#0b1640,#2a3cff)", border: 0 }}><h3>Birinchi 100 ta tovar o'z narxida</h3><p className="small" style={{ margin: 0 }}>Narxlar so'mda. {CITY} bo'ylab yetkazish bepul.</p></div>
          <div className="chips" style={{ marginTop: 10 }}>{Object.keys(PCATS).map((k) => <button key={k} className={`chip ${cat === k ? "on" : ""}`} onClick={() => set({ storeCat: k })}>{PCATS[k]}</button>)}</div></>}
      <div className="list">{list.map(prodRow)}</div>
      <p className="note">Narxlar Texnomart va Uzum Market (Toshkent, 2026-yil dekabr) bo'yicha. ~ belgisi: taxminiy narx.</p>
    </>
  );
}

/* ---------------- Taom ---------------- */
function FoodCard({ r, m, i }) {
  const S = useS();
  const [n, p, em, rt, vt, note, img] = m, k = r.id + ":" + i, q = S.foodCart[k] || 0;
  const ch = (d) => set((s) => { s.foodCart[k] = (s.foodCart[k] || 0) + d; if (s.foodCart[k] <= 0) delete s.foodCart[k]; });
  return (
    <div className="fcard"><div className="ph">{img ? <img src={img} alt={n} loading="lazy" onError={(e) => e.currentTarget.remove()} /> : null}<span aria-hidden="true">{em || "🍽️"}</span></div>
      <div className="fp">{uzs(p)}</div><div className="fn">{n}</div>{note ? <div className="fs">{note}</div> : null}{vt ? <div className="fr"><i>★ {rt}</i> · {vt} baho</div> : null}
      <div className="fa">{q ? <Qty q={q} onDec={() => ch(-1)} onInc={() => ch(1)} /> : <button className="btn p" onClick={() => ch(1)}>+ Qo'shish</button>}</div></div>
  );
}
export function Food() {
  const S = useS();
  if (S.foodZone === undefined || S.foodZone === null) return (
    <div className="panel" style={{ textAlign: "center" }}>
      <div style={{ width: 84, height: 84, margin: "6px auto 12px", borderRadius: 24, background: "linear-gradient(135deg,#9be000,#e3ff6b)", display: "grid", placeItems: "center" }}><Icon id="food" c="#132000" w={1.6} /></div>
      <h3>Yetkazish manzili</h3><p className="mut">Taom yetkazish hozircha faqat {CITY} tumani bo'ylab (markazdan 20 km) ishlaydi.</p>
      <button className="btn p w" onClick={() => set({ foodZone: true })}>📍 Men {CITY} tumanidaman</button><button className="btn w" onClick={() => set({ foodZone: false })}>Boshqa hududdaman</button></div>
  );
  if (S.foodZone === false) return (
    <div className="panel" style={{ textAlign: "center" }}><h3>Bu hudud hozircha xizmat zonasida emas</h3><p className="mut">Taom yetkazish hozir faqat {CITY} tumanida. Yangi hududlar qo'shilganda e'lon qilamiz.</p>
      <button className="btn p w" onClick={() => set({ foodZone: true })}>Baribir menyuni ko'rish</button><button className="btn w" onClick={() => go("home")}>‹ Bosh sahifaga</button></div>
  );
  const r = S.foodRest && RESTS.find((x) => x.id === S.foodRest);
  if (r) return (
    <>
      <div className="sh-art" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><Star /><b>{r.n}</b></div><p className="mut">{r.s}</p>
      <div className="fgrid2">{r.menu.map((m, i) => <FoodCard key={i} r={r} m={m} i={i} />)}</div>
      <button className="btn w" onClick={() => set({ foodRest: null })}>‹ Boshqa restoranlar</button><button className="btn g w" onClick={() => go("cart")}>Savatga o'tish</button>
    </>
  );
  return (
    <>
      <div className="chips"><button className="chip" onClick={() => go("recipes")}>🍲 Retseptlar</button><button className="chip" onClick={() => go("calories")}>🔥 Kaloriya</button><button className="chip" onClick={() => go("cart")}>🛒 Savat</button></div>
      <p className="mut">{CITY} restoranlari: tanlang va buyurtma bering.</p>
      <div className="list">{RESTS.map((x) => <button key={x.id} className="li" onClick={() => set({ foodRest: x.id })}><div className="ic" style={{ background: `linear-gradient(135deg,${x.c[0]},${x.c[1]})` }}><Icon id="food" /></div><div className="grow"><b>{x.n}</b><small>{x.s}</small></div><span className="mut">›</span></button>)}</div>
      <p className="note">Restoranlar va narxlar namuna.</p>
    </>
  );
}

/* ---------------- Savat ---------------- */
const foodItem = (k) => { const [rid, i] = k.split(":"); const r = RESTS.find((x) => x.id === rid); return r && r.menu[+i] ? { r, n: r.menu[+i][0], p: r.menu[+i][1] } : null; };
export function cartLines(S) {
  const a = Object.entries(S.cart).map(([id, q]) => { const p = PRODUCTS.find((x) => x.id === id); return p && { k: id, kind: "store", n: p.n, p: p.p, q }; }).filter(Boolean);
  const b = Object.entries(S.foodCart).map(([k, q]) => { const f = foodItem(k); return f && { k, kind: "food", n: f.n + " · " + f.r.n, p: f.p, q }; }).filter(Boolean);
  return [...a, ...b];
}
export const cartCount = (S) => Object.values(S.cart).reduce((a, b) => a + b, 0) + Object.values(S.foodCart).reduce((a, b) => a + b, 0);

function orderStatus(o) { const m = (Date.now() - o.at) / 60000; return m < 2 ? ["p", "Qabul qilindi"] : m < 10 ? ["p", "Tayyorlanmoqda"] : m < 30 ? ["p", "Yo'lda"] : ["d", "Yetkazildi"]; }
export function Orders() {
  const S = useS();
  if (!S.orders.length) return null;
  return (
    <div className="list">{S.orders.slice().reverse().slice(0, 8).map((o) => { const [c, l] = orderStatus(o); return (
      <div key={o.no + "" + o.at} className="li"><div className="ic" style={{ background: "#ffffff14" }}><Icon id={o.kind === "food" ? "food" : "cart"} /></div>
        <div className="grow"><b>#{o.no} · {o.where}</b><small>{new Date(o.at).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short" })} · {o.pay}</small></div>
        <div style={{ textAlign: "right" }}><div className="price">{fmt(o.sum)}</div><span className={`st ${c}`}>{l}</span></div></div>); })}</div>
  );
}

function Checkout() {
  const S = useS();
  const [name, setName] = useState(S.name || (session.user && session.user.name) || "");
  const [phone, setPhone] = useState("");
  const [addr, setAddr] = useState("");
  const [pay, setPay] = useState("Naqd");
  const [errText, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    let ph = phone.replace(/\D/g, ""); if (ph.length === 9) ph = "998" + ph;
    if (name.trim().length < 2) return setErr("Ismingizni yozing");
    if (!/^998(33|5\d|7\d|8[78]|9\d|20)\d{7}$/.test(ph)) return setErr("Telefon raqamni to'g'ri yozing: +998 90 123 45 67");
    if (addr.trim().length < 5) return setErr("Manzilni to'liqroq yozing (mahalla, ko'cha, uy)");
    setBusy(true); setErr("");
    const lines = cartLines(getS()); const made = []; let fail = 0;
    for (const [kind, where] of [["store", "Store"], ["food", "Taom"]]) {
      const ls = lines.filter((l) => l.kind === kind); if (!ls.length) continue;
      try {
        const r = await api.post("order", { kind, items: ls.map((l) => ({ n: l.n, q: l.q, p: l.p })), name: name.trim(), phone: "+" + ph, address: addr.trim(), pay });
        const sum = ls.reduce((a, l) => a + l.p * l.q, 0);
        const o = { no: r.no, at: Date.now(), sum, pay, kind, where, items: ls.map((l) => [l.n, l.q]) };
        made.push(o);
        set((s) => { s.orders.push(o); if (kind === "store") s.cart = {}; else s.foodCart = {}; });
      } catch (x) { fail++; }
    }
    setBusy(false);
    if (!made.length) return setErr("⚠️ Buyurtma yuborilmadi. Internetni tekshirib, qayta urinib ko'ring.");
    const first = getS().orders.length === made.length;
    addPoints(first ? 50 : 10, first ? "birinchi buyurtma" : "buyurtma");
    ui.closeSheet(); confetti(getS().anim);
    ui.toast(`✅ Buyurtma #${made.map((o) => o.no).join(", #")} qabul qilindi!` + (fail ? " Bir qismi yuborilmadi — savatda qoldi." : ""));
  };
  return (
    <>
      <h3 style={{ fontSize: 22 }}>Buyurtma berish</h3>
      <form onSubmit={submit} noValidate>
        <label className="lb" htmlFor="cn">Ism</label><input className="in" id="cn" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="lb" htmlFor="cp">Telefon</label><input className="in" id="cp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <label className="lb" htmlFor="ca">Manzil</label><input className="in" id="ca" autoComplete="street-address" placeholder="Mahalla, ko'cha, uy" value={addr} onChange={(e) => setAddr(e.target.value)} />
        <label className="lb">To'lov usuli</label><div className="row">{["Naqd", "Click", "Payme"].map((m) => <button type="button" key={m} className={`chip ${pay === m ? "on" : ""}`} onClick={() => setPay(m)}>{m}</button>)}</div>
        <p className="small mut" style={{ marginTop: 8 }}>Click va Payme ulanmaguncha to'lov yetkazilganda olinadi.</p>
        <p style={{ color: "#ff7a9a", fontWeight: 700, minHeight: 22, margin: 0 }}>{errText}</p>
        <button className="btn p w" type="submit" disabled={busy}>{busy ? "⏳ Yuborilmoqda…" : "Tasdiqlash"}</button>
      </form>
    </>
  );
}

export function Cart() {
  const S = useS();
  const lines = cartLines(S), sum = lines.reduce((a, l) => a + l.p * l.q, 0);
  const ch = (l, d) => set((s) => { const box = l.kind === "food" ? s.foodCart : s.cart; box[l.k] = (box[l.k] || 0) + d; if (box[l.k] <= 0) delete box[l.k]; });
  if (!lines.length) return (
    <><Empty>Savat bo'sh</Empty><div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}><button className="btn" onClick={() => go("store")}>Store</button><button className="btn" onClick={() => go("food")}>Taom</button></div>
      {S.orders.length ? <><h2>Buyurtmalarim</h2><Orders /></> : null}</>
  );
  return (
    <>
      <div className="list">{lines.map((l) => <div key={l.k} className="li"><div className="ic" style={{ background: "#ffffff14" }}><Icon id={l.kind === "food" ? "food" : "cart"} /></div>
        <div className="grow"><b>{l.n}</b><div className="price">{fmt(l.p * l.q)}</div></div><Qty q={l.q} onDec={() => ch(l, -1)} onInc={() => ch(l, 1)} /></div>)}</div>
      <div className="panel"><div className="row"><b className="grow">Jami</b><b className="price" style={{ fontSize: 20 }}>{fmt(sum)}</b></div>
        <button className="btn p w" onClick={() => ui.openSheet(<Checkout />)}>Buyurtma berish</button></div>
      {S.orders.length ? <><h2>Buyurtmalarim</h2><Orders /></> : null}
    </>
  );
}

export function Donate() {
  return (
    <>
      <div className="panel" style={{ background: "linear-gradient(135deg,#0d0b2a,#3b1d6e)", border: 0, textAlign: "center" }}>
        <div style={{ width: 84, height: 84, margin: "6px auto 12px", borderRadius: 24, background: "#ffc54222", display: "grid", placeItems: "center" }}><Icon id="donate" c="#ffc542" w={1.6} /></div>
        <h3 style={{ color: "var(--gold)" }}>Loyihani qo'llab-quvvatlang</h3><p>Har bir donat server va yangi bo'limlar uchun ishlatiladi.</p></div>
      <div className="panel"><h3>Qanday donat qilish mumkin</h3><p className="mut">Onlayn to'lov (Click, Payme) hali ulanmagan. Ulangach, shu yerda bir bosishda donat qilish mumkin bo'ladi.</p>
        <p className="mut" style={{ margin: 0 }}>Hozircha sayt egasi bilan "Reklama" bo'limidagi forma orqali bog'lanishingiz mumkin.</p><button className="btn g w" onClick={() => go("ads")}>Bog'lanish</button></div>
    </>
  );
}
