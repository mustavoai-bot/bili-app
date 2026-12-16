import { useEffect, useRef, useState } from "react";
import { BUNKER, DRIVE, FILMS, GENRES, LUCK, MAFIA_ROLES, MEM_ICONS, QUIZ } from "../data.js";
import { Hero, Icon, Ring, go } from "../components/ui.jsx";
import { confetti, speak } from "../lib/effects.js";
import { addPoints, dayStr, getS, rand, set, shuffle, useS } from "../lib/store.js";
import { haptic, ui } from "../lib/ui.js";

const LIMIT = 30;
function dailyLeft(key) { const s = getS()[key] || {}; return s.day === dayStr() ? Math.max(0, LIMIT - s.n) : LIMIT; }
function bumpDaily(key) { set((s) => { if (!s[key] || s[key].day !== dayStr()) s[key] = { day: dayStr(), n: 0 }; s[key].n++; }); }

/* ---------------- Omad o'yinlari ---------------- */
const PRIZE = { "🎯": (v) => (v === 6 ? 15 : 0), "🏀": (v) => (v >= 4 ? 8 : 0), "⚽": (v) => (v >= 3 ? 8 : 0), "🎲": (v) => (v === 6 ? 10 : 0), "🎳": (v) => (v === 6 ? 15 : 0), "🎰": (v) => (v === 64 ? 100 : [1, 22, 43].includes(v) ? 25 : 0) };
const slotSym = (v) => { const s = ["BAR", "🍇", "🍋", "7️⃣"], n = v - 1; return [s[n % 4], s[Math.floor(n / 4) % 4], s[Math.floor(n / 16) % 4]]; };
function luckRes(e, v) {
  if (e === "🎰") return slotSym(v).join(" ");
  if (e === "🏀" || e === "⚽") return (e === "🏀" ? v >= 4 : v >= 3) ? "Kirdi! 🥅" : "O'tib ketdi 😅";
  if (e === "🎯") return v === 6 ? "Markaz! 🎯" : ["Tegmadi", "Chekka", "Chekka", "O'rta", "Yaqin"][v - 1] || "";
  if (e === "🎳") return v === 6 ? "Strayk! 🎳" : v + " ta kegli";
  return "Tushdi: " + v;
}
export function Luck() {
  const S = useS();
  const [busy, setBusy] = useState(null);
  const [last, setLast] = useState(null);
  const play = (e) => {
    if (busy) return; setBusy(e); haptic();
    setTimeout(() => {
      const max = { "🎰": 64, "🏀": 5, "⚽": 5 }[e] || 6, v = 1 + Math.floor(Math.random() * max);
      const win = PRIZE[e](v), canScore = dailyLeft("luck") > 0;
      bumpDaily("luck");
      const pts = win && canScore ? win : 0;
      if (pts) addPoints(pts);
      setLast({ e, v, win, pts }); setBusy(null);
    }, 1500);
  };
  return (
    <>
      <Hero g={["#c3123f", "#ff9a1f"]} label="Omad" title="Omad o'yinlari" desc="Omadingizni sinang — yutsangiz hisobingizga ball qo'shiladi" ic="games" />
      <div className={`lkstage ${busy ? "spin" : ""}`}><div className="lkbig">{busy || (last ? last.e : "🎲")}</div>
        <div className="lkt">{busy ? "…" : last ? luckRes(last.e, last.v) : "O'yinni tanlang"}</div>
        {!busy && last ? <div className={`lkp ${last.pts ? "win" : ""}`}>{last.pts ? `🎉 +${last.pts} ball` : last.win ? "Bugungi ball limiti tugadi" : "Bu safar omad kelmadi"}</div> : null}</div>
      <div className="lkgrid">{LUCK.map(([e, n, d]) => <button key={e} className="lkb" disabled={!!busy} onClick={() => play(e)}><span>{e}</span><b>{n}</b><small>{d}</small></button>)}</div>
      <p className="note">Kuniga {LIMIT} ta o'yin ball beradi · bugun qoldi: <b>{dailyLeft("luck")}</b> · jami ballingiz: <b>{S.points}</b>.</p>
    </>
  );
}

/* ---------------- Kino viktorina ---------------- */
function kqNew() {
  const ok = FILMS.filter((f) => f.d && f.d.length > 30 && !(f.t + " " + (f.en || "")).split(/[\s:()!,.]+/).some((w) => w.length > 3 && f.d.toLowerCase().includes(w.toLowerCase())));
  const f = rand(ok);
  return { f, o: shuffle([f, ...shuffle(FILMS.filter((x) => x.code !== f.code)).slice(0, 3)]) };
}
export function KQuiz() {
  const S = useS();
  const [q, setQ] = useState(kqNew);
  const [ans, setAns] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const answer = (code) => {
    if (ans) return;
    const right = code === q.f.code, canScore = dailyLeft("kq") > 0;
    let pts = 0;
    if (right && canScore) { pts = 10; bumpDaily("kq"); addPoints(10); }
    setScore([score[0] + (right ? 1 : 0), score[1] + 1]); setAns({ code, right, pts }); haptic();
  };
  const { f, o } = q;
  return (
    <>
      <Hero g={["#7a0a1a", "#ffb21c"]} label="Viktorina" title="Kino viktorina" desc="Tavsifdan kinoni toping — to'g'ri javob uchun +10 ball" ic="quiz" />
      <div className="stat"><div><b>{score[0]}/{score[1]}</b><small>to'g'ri javoblar</small></div><div><b>{dailyLeft("kq")}</b><small>bugun ballli savol</small></div><div><b>{S.points}</b><small>ballaringiz</small></div></div>
      <div className="panel"><small className="mut">Bu qaysi kino?</small><p style={{ fontSize: 16, lineHeight: 1.5, margin: "8px 0" }}>{f.d}</p><small className="mut">🎭 {f.g.map((g) => GENRES[g]).join(", ")}</small></div>
      <div className="list">{o.map((x) => (
        <button key={x.code} className={`li kqo ${ans ? (x.code === f.code ? "ok" : x.code === ans.code ? "bad" : "") : ""}`} disabled={!!ans} onClick={() => answer(x.code)}>
          <div className="grow"><b>{x.t}</b></div>{ans && x.code === f.code ? "✅" : ans && x.code === ans.code ? "❌" : ""}</button>))}</div>
      {ans ? <><div className="panel" style={{ marginTop: 12 }}><b>{ans.right ? (ans.pts ? `✅ To'g'ri! +${ans.pts} ball` : "✅ To'g'ri!") : "❌ Noto'g'ri"}</b><p className="small mut" style={{ margin: "6px 0 0" }}>{f.t} ({f.y}){f.r ? " · ★ " + f.r : ""}</p></div>
        <button className="btn p w" style={{ marginTop: 10 }} onClick={() => { setQ(kqNew()); setAns(null); scrollTo({ top: 0, behavior: "smooth" }); }}>Keyingi savol →</button></> : null}
    </>
  );
}

/* ---------------- Viktorina va haydovchilik testi ---------------- */
export function Quiz({ kind }) {
  const S = useS();
  const [qz, setQz] = useState(null);
  useEffect(() => setQz(null), [kind]);
  const best = kind === "quiz" ? S.quizBest : S.driveBest;
  const start = () => { const src = kind === "quiz" ? QUIZ : DRIVE; setQz({ qs: shuffle(src).slice(0, 10).map(([q, o, a]) => ({ q, opts: shuffle(o.map((x, i) => ({ x, ok: i === a }))) })), i: 0, score: 0, ans: null }); };
  const answer = (i) => { if (qz.ans !== null) return; const ok = qz.qs[qz.i].opts[i].ok; if (ok) addPoints(5); setQz({ ...qz, ans: i, score: qz.score + (ok ? 1 : 0) }); };
  const next = () => {
    const n = { ...qz, i: qz.i + 1, ans: null };
    if (n.i >= n.qs.length) {
      const k = kind === "quiz" ? "quizBest" : "driveBest";
      set((s) => { if (n.score > s[k]) s[k] = n.score; });
      if (kind === "driving" && n.score >= 8) addPoints(30, "test bonusi");
      if (n.score >= 8) confetti(getS().anim);
    }
    setQz(n);
  };
  if (!qz) return (
    <div className="panel" style={{ textAlign: "center" }}>
      <div style={{ width: 84, height: 84, margin: "6px auto 12px", borderRadius: 24, background: `linear-gradient(135deg,${kind === "quiz" ? "#ff3d8b,#ff9ac1" : "#c96a3c,#f3b48c"})`, display: "grid", placeItems: "center" }}><Icon id={kind} w={1.6} /></div>
      <h3>{kind === "quiz" ? "Viktorina" : "Haydovchilik testi (mashq)"}</h3>
      <p className="mut">10 ta savol. Har bir to'g'ri javob +5 ball{kind === "driving" ? ", 8 tadan ko'p to'g'ri javob bersangiz +30 bonus" : ""}.</p>
      <p style={{ fontWeight: 800 }}>Rekordingiz: {best}/10</p><button className="btn p w" onClick={start}>Boshlash</button>
      {kind === "driving" ? <p className="note">Bu umumiy qoidalar bo'yicha mashq savollari. Rasmiy imtihon savollari emas.</p> : null}
    </div>
  );
  if (qz.i >= qz.qs.length) { const s = qz.score; return (
    <div className="panel" style={{ textAlign: "center" }}><h3>Natija</h3><Ring fr={s / 10} col="#ffc542"><b>{s}/10</b><small className="mut">to'g'ri</small></Ring>
      <p>{s >= 8 ? "Ajoyib natija! 🎉" : s >= 5 ? "Yaxshi! Yana urinib ko'ring." : "Mashq qilishda davom eting."}</p><button className="btn p w" onClick={start}>Qaytadan</button></div>); }
  const q = qz.qs[qz.i];
  return (
    <>
      <div className="row"><span className="grow small mut">Savol {qz.i + 1}/{qz.qs.length}</span><span className="small" style={{ fontWeight: 800, color: "var(--gold)" }}>✓ {qz.score}</span></div>
      <div className="qbar"><i style={{ width: (qz.i / qz.qs.length) * 100 + "%" }} /></div>
      <div className="panel"><h3 style={{ fontSize: 19, lineHeight: 1.35 }}>{q.q}</h3>
        {q.opts.map((o, i) => <button key={i} className={`opt ${qz.ans !== null ? (o.ok ? "right" : qz.ans === i ? "wrong" : "") : ""}`} disabled={qz.ans !== null} onClick={() => answer(i)}>{o.x}</button>)}</div>
      {qz.ans !== null ? <button className="btn p w" onClick={next}>{qz.i + 1 < qz.qs.length ? "Keyingi savol" : "Natijani ko'rish"}</button> : null}
    </>
  );
}

/* ---------------- Xotira o'yini ---------------- */
export function Games() {
  const S = useS();
  const [mg, setMg] = useState(null);
  const lock = useRef(false);
  const start = () => setMg({ cards: shuffle([...MEM_ICONS, ...MEM_ICONS]).map((ic) => ({ ic, up: false, done: false })), open: [], moves: 0 });
  const flip = (i) => {
    if (!mg || lock.current) return;
    const cards = mg.cards.map((c) => ({ ...c })); const c = cards[i];
    if (c.up || c.done) return;
    c.up = true; const open = [...mg.open, i]; let moves = mg.moves;
    if (open.length === 2) {
      moves++;
      const [a, b] = open.map((k) => cards[k]);
      if (a.ic === b.ic) {
        a.done = b.done = true;
        setMg({ cards, open: [], moves });
        if (cards.every((x) => x.done)) { set((s) => { s.gamesWon++; }); addPoints(20 + (moves < 20 ? 20 : 0), "g'alaba"); confetti(getS().anim); }
        return;
      }
      lock.current = true; setMg({ cards, open, moves });
      setTimeout(() => { setMg((m) => ({ ...m, cards: m.cards.map((x, k) => (open.includes(k) ? { ...x, up: false } : x)), open: [] })); lock.current = false; }, 800);
      return;
    }
    setMg({ cards, open, moves });
  };
  if (!mg) return (
    <div className="panel" style={{ textAlign: "center" }}><h3>Xotira o'yini</h3><p className="mut">Juft rasmlarni toping. G'alaba uchun +20 ball, 20 ta yurishdan kam bo'lsa yana +20.</p>
      <p style={{ fontWeight: 800 }}>G'alabalar: {S.gamesWon}</p><button className="btn p w" onClick={start}>O'ynash</button></div>
  );
  const done = mg.cards.every((c) => c.done);
  return (
    <>
      <div className="row"><span className="grow mut">Yurishlar: <b style={{ color: "var(--ink)" }}>{mg.moves}</b></span><button className="btn sm" onClick={start}>Qaytadan</button></div>
      <div className="mem">{mg.cards.map((c, i) => <button key={i} className={c.done ? "done" : c.up ? "up" : ""} onClick={() => flip(i)} aria-label="Karta"><Icon id={c.ic} c={c.done ? "#3ef0a0" : "#ffc542"} w={2} /></button>)}</div>
      {done ? <div className="panel" style={{ textAlign: "center" }}><h3>G'alaba! 🎉</h3><p>{mg.moves} ta yurishda topdingiz.</p></div> : null}
    </>
  );
}

/* ---------------- Mafia ---------------- */
const MAFIA_TEXT = "Shahar uxlaydi. Hamma ko'zini yumsin. Mafia uyg'onadi va bir-birini taniydi. Mafia qurbonni tanlaydi. Mafia uxlaydi. Doktor uyg'onadi va kimni qutqarishini tanlaydi. Doktor uxlaydi. Komissar uyg'onadi va bitta odamni tekshiradi. Komissar uxlaydi. Tong otdi. Shahar uyg'onadi!";
export function Mafia() {
  const [mf, setMf] = useState(null);
  const [n, setN] = useState(8);
  const deal = () => { const k = Math.max(5, Math.min(20, +n || 8)), maf = Math.max(1, Math.floor(k / 4)); setMf({ n: k, roles: shuffle([...Array(maf).fill("mafia"), "doctor", "sheriff", ...Array(k - maf - 2).fill("citizen")]), i: 0, shown: false }); };
  if (!mf) return (
    <>
      <div className="panel"><h3>Davrada Mafia</h3><p className="mut">Bitta telefonni qo'ldan-qo'lga uzatasiz: har kim o'z rolini yashirincha ko'radi. Rollar avtomatik taqsimlanadi.</p>
        <label className="lb" htmlFor="mfn">O'yinchilar soni (5–20)</label><input className="in" id="mfn" type="number" min="5" max="20" value={n} onChange={(e) => setN(e.target.value)} /><button className="btn p w" onClick={deal}>Rollarni tarqatish</button></div>
      <h2>Rollar</h2><div className="list">{Object.values(MAFIA_ROLES).map((r) => <div key={r.n} className="li"><div className="ic" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><Icon id="mafia" /></div><div className="grow"><b>{r.n}</b><small>{r.d}</small></div></div>)}</div>
    </>
  );
  if (mf.i >= mf.n) return (
    <div className="panel" style={{ textAlign: "center" }}><h3>Hamma rolini oldi!</h3><p className="mut">Boshlovchi: "Shahar uxlaydi…" deb o'yinni boshlang.</p>
      <button className="btn p w" onClick={() => speak(MAFIA_TEXT, getS().lang) || ui.toast("Ovozli o'qish bu brauzerda yo'q")}>🔊 Ovozli boshlovchi</button><button className="btn w" onClick={() => setMf(null)}>Yangi o'yin</button></div>
  );
  const r = MAFIA_ROLES[mf.roles[mf.i]];
  return (
    <>
      <p className="mut" style={{ textAlign: "center" }}>{mf.i + 1}-o'yinchi telefonni oladi. Boshqalar qaramasin!</p>
      {mf.shown ? <><div className="rolecard" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><small>Sizning rolingiz</small><b>{r.n}</b><p style={{ margin: 0 }}>{r.d}</p></div>
        <button className="btn p w" onClick={() => setMf({ ...mf, shown: false, i: mf.i + 1 })}>Yashirish va keyingisiga berish</button></>
        : <><div className="rolecard" style={{ background: "#ffffff10", border: "1px dashed #ffffff33" }}><b style={{ fontSize: 60 }}>?</b><p className="mut" style={{ margin: 0 }}>Rolni ko'rish uchun bosing</p></div>
          <button className="btn g w" onClick={() => setMf({ ...mf, shown: true })}>Rolimni ko'rsat</button></>}
    </>
  );
}

/* ---------------- Bunker ---------------- */
export function Bunker() {
  const [bk, setBk] = useState(null);
  const [n, setN] = useState(6);
  const deal = () => {
    const k = Math.max(4, Math.min(10, +n || 6)), p = (key) => shuffle(BUNKER[key]);
    const J = p("jobs"), H = p("health"), B = p("hobby"), T = p("trait"), G = p("bag");
    setBk({ cat: rand(BUNKER.cat), seats: Math.ceil(k / 2), players: Array.from({ length: k }, (_, i) => ({ job: J[i % J.length], health: H[i % H.length], hobby: B[i % B.length], trait: T[i % T.length], bag: G[i % G.length], age: 18 + Math.floor(Math.random() * 50) })), i: 0, shown: false });
  };
  if (!bk) return (
    <div className="panel"><h3>Bunker</h3><p className="mut">Halokat yuz berdi, bunkerda esa joy faqat yarmiga yetadi. Har kim o'z kartasini ko'radi va nega aynan u kerakligini isbotlaydi.</p>
      <label className="lb" htmlFor="bkn">O'yinchilar soni (4–10)</label><input className="in" id="bkn" type="number" min="4" max="10" value={n} onChange={(e) => setN(e.target.value)} /><button className="btn p w" onClick={deal}>Kartalarni tarqatish</button></div>
  );
  if (bk.i >= bk.players.length) return (
    <div className="panel"><h3>Halokat</h3><p>{bk.cat}</p><p style={{ fontWeight: 800 }}>Bunkerda {bk.seats} ta joy bor. Muhokama qiling va kim qolishini ovoz bilan hal qiling!</p><button className="btn w" onClick={() => setBk(null)}>Yangi o'yin</button></div>
  );
  const p = bk.players[bk.i];
  return (
    <>
      <div className="panel"><small className="mut">Halokat</small><p style={{ margin: "4px 0 0", fontWeight: 700 }}>{bk.cat}</p></div>
      <p className="mut" style={{ textAlign: "center", marginTop: 12 }}>{bk.i + 1}-o'yinchi telefonni oladi</p>
      {bk.shown ? <><div className="rolecard" style={{ background: "linear-gradient(135deg,#2d3a12,#8bb31f)", alignItems: "stretch", textAlign: "left" }}><b style={{ fontSize: 22 }}>{p.job}, {p.age} yosh</b>
        <div>❤️ Sog'liq: <b style={{ font: "inherit", fontWeight: 800 }}>{p.health}</b></div><div>🎯 Hobbi: {p.hobby}</div><div>🧠 Xususiyat: {p.trait}</div><div>🎒 Bagaj: {p.bag}</div></div>
        <button className="btn p w" onClick={() => setBk({ ...bk, shown: false, i: bk.i + 1 })}>Yashirish va keyingisiga berish</button></>
        : <><div className="rolecard" style={{ background: "#ffffff10", border: "1px dashed #ffffff33" }}><b style={{ fontSize: 60 }}>?</b></div><button className="btn g w" onClick={() => setBk({ ...bk, shown: true })}>Kartamni ko'rsat</button></>}
    </>
  );
}

