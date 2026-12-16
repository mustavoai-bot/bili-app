import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BOOKS, FILMS, GENRES, MOODS, MUSIC, RD, STORIES, TV_CATS, TV_CH } from "../data.js";
import { BookCover, Empty, Hero, Icon, Loading, Poster, Star, go } from "../components/ui.jsx";
import { api } from "../lib/api.js";
import { MUS } from "../lib/music.js";
import { rdFetch } from "../lib/reader.js";
import { speak, stopSpeak } from "../lib/effects.js";
import { addPoints, getS, rand, set, t, useS } from "../lib/store.js";
import { haptic, ui } from "../lib/ui.js";

export const topFilms = () => FILMS.filter((f) => f.r && !f.pd).sort((a, b) => b.r - a.r || a.y - b.y);
const genres = (f) => f.g.map((g) => GENRES[g]).join(", ");
const filmURL = (f) => "https://archive.org/download/" + f.src.id + "/" + encodeURIComponent(f.src.file);

/* ---------------- kino oynasi va pleyer ---------------- */
function FilmSheet({ code, label }) {
  const S = useS();
  const f = FILMS.find((x) => x.code === +code);
  if (!f) return <Empty>Bunday kodli kino topilmadi</Empty>;
  const fv = S.fav.includes(f.code), w = S.watch.includes(f.code);
  const tog = (k) => set((s) => { s[k] = s[k].includes(f.code) ? s[k].filter((x) => x !== f.code) : [...s[k], f.code]; });
  return (
    <>
      {label ? <p style={{ color: "var(--gold)", fontWeight: 800, margin: "0 0 6px" }}>{label}</p> : null}
      <div className="row" style={{ alignItems: "flex-start" }}>
        <div style={{ width: 110, flex: "none" }}><Poster f={f} small /></div>
        <div><h3 style={{ fontSize: 22 }}>{f.t}</h3><p className="small mut">{f.y} · {f.m ? f.m + " daqiqa · " : ""}{genres(f)}</p>
          <p style={{ color: "var(--gold)", fontWeight: 800 }}>{f.r ? `★ ${f.r} / 10 (IMDb) · ` : f.now ? "Kinoteatrlarda · " : ""}kod #{f.code}</p></div>
      </div>
      <p style={{ marginTop: 12 }}>{f.d}</p>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <button className={`btn ${fv ? "p" : ""}`} onClick={() => tog("fav")}>{fv ? "♥ Sevimlilarda" : "♡ Sevimli"}</button>
        <button className={`btn ${w ? "ok" : ""}`} onClick={() => tog("watch")}>{w ? "✓ Ro'yxatda" : "+ Ko'raman"}</button>
      </div>
      <a className="btn g w" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(f.t + " " + f.y + " official trailer")}`} target="_blank" rel="noopener" style={{ textDecoration: "none" }}>▶ {f.pd ? "Treyler / sahnalar" : "Rasmiy treylerni ko'rish"}</a>
      {f.src ? <><button className="btn p w" onClick={() => playFilm(f.code)}>▶ To'liq filmni shu yerda ko'rish</button>
        <a className="btn w" href={filmURL(f)} download target="_blank" rel="noopener" style={{ textDecoration: "none" }}>⬇ Yuklab olish ({f.src.size})</a></> : null}
    </>
  );
}
export function filmSheet(code, label) {
  if (!FILMS.find((x) => x.code === +code)) { ui.toast("Bunday kodli kino topilmadi"); return; }
  ui.openSheet(<FilmSheet code={code} label={label} />);
}

function Player({ f }) {
  const [msg, setMsg] = useState("⏳ Video yuklanmoqda… Internet sekin bo'lsa biroz kuting.");
  return (
    <div id="player" role="dialog" aria-label={f.t}>
      <div className="pl-top"><b>{f.t} <span className="mut">({f.y})</span></b><button className="pl-x" aria-label="Yopish" onClick={() => ui.closeOverlay()}>✕</button></div>
      <video controls playsInline preload="metadata" src={filmURL(f)} onCanPlay={() => setMsg("▶ Tayyor. Play tugmasini bosing, to'liq ekran uchun ⛶.")} onError={() => setMsg("⚠️ Video ochilmadi. Internetni tekshiring yoki «Yuklab olish» tugmasini bosing.")} />
      <p className="pl-msg mut small">{msg}</p>
      <div className="pl-act"><a className="btn p" href={filmURL(f)} download target="_blank" rel="noopener" style={{ textDecoration: "none" }}>⬇ Yuklab olish ({f.src.size})</a><button className="btn" onClick={() => ui.closeOverlay()}>Yopish</button></div>
      <p className="mut small" style={{ margin: "10px 16px" }}>{f.d}<br />Manba: archive.org · ommaviy mulk (public domain), bepul va qonuniy.</p>
    </div>
  );
}
export function playFilm(code) {
  const f = FILMS.find((x) => x.code === +code);
  if (!f || !f.src) { ui.toast("Bu kino uchun video yo'q"); return; }
  haptic();
  ui.openOverlay(<Player f={f} />);
}

/* ---------------- Kinolar ---------------- */
export function Movies() {
  const S = useS();
  const [genre, setGenre] = useState("all");
  const [q, setQ] = useState("");
  const [code, setCode] = useState("");
  const ql = q.trim().toLowerCase();
  const list = FILMS.filter((f) => (genre === "all" || f.g.includes(genre)) && (!ql || f.t.toLowerCase().includes(ql) || String(f.code) === ql || f.d.toLowerCase().includes(ql)));
  const mood = (i) => { const pool = FILMS.filter((f) => f.mood === i && !S.watch.includes(f.code)); const f = rand(pool.length ? pool : FILMS.filter((f) => f.mood === i)); filmSheet(f.code, "Bugungi tavsiya: " + MOODS[i]); };
  return (
    <>
      <div className="panel"><form className="row" onSubmit={(e) => { e.preventDefault(); filmSheet(code.trim()); }}>
        <input className="in grow" inputMode="numeric" maxLength={6} placeholder="Kino kodini kiriting, masalan 1001" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn p" type="submit">Topish</button></form></div>
      <div className="panel" style={{ background: "linear-gradient(135deg,#ff2d75cc,#ff7a1fcc)", border: 0 }}><h3>Bugun nima ko'raman?</h3><p className="small">Kayfiyatingizni tanlang: mos kinoni topaman</p>
        <div className="row wrap">{MOODS.map((m, i) => <button key={m} className="chip" onClick={() => mood(i)} style={{ background: "#ffffff26", border: 0 }}>{m}</button>)}</div></div>
      <label className="srch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input className="in" type="search" placeholder="Nom yoki tavsif bo'yicha qidirish…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <div className="chips" style={{ marginTop: 8 }}>{[["all", "Hammasi"], ...Object.entries(GENRES)].map(([k, v]) => <button key={k} className={`chip ${genre === k ? "on" : ""}`} onClick={() => setGenre(k)}>{v}</button>)}</div>
      <div className="fgrid">{list.length ? list.map((f) => <button key={f.code} className="film" onClick={() => filmSheet(f.code)}><Poster f={f} /><small>{f.y} · {genres(f)}</small></button>) : <div className="empty" style={{ gridColumn: "1/-1" }}>{t("nothing")}</div>}</div>
      {S.watch.length ? <><h2>Ko'raman ro'yxati<small>{S.watch.length}</small></h2><div className="fgrid">{S.watch.map((c) => FILMS.find((f) => f.code === c)).filter(Boolean).map((f) => <button key={f.code} className="film" onClick={() => filmSheet(f.code)}><Poster f={f} /></button>)}</div></> : null}
      <p className="note">Reytinglar IMDb bo'yicha (taxminan). "YANGI" filmlar kinoteatrlarda; 1920-yillar klassikasi ommaviy mulk, archive.org'da bepul ko'riladi.</p>
    </>
  );
}

export function FreeFilms() {
  const L = FILMS.filter((f) => f.pd);
  return (
    <>
      <Hero g={["#3a2a10", "#c9973a"]} label="Bepul" title="Bepul to'liq kinolar" desc="Mualliflik huquqi tugagan klassik filmlar: ilovaning o'zida ko'ring yoki yuklab oling" ic="movies" />
      <div className="list" style={{ marginTop: 12 }}>{L.map((f) => (
        <button key={f.code} className="li" onClick={() => playFilm(f.code)}><div style={{ width: 64, flex: "none" }}><Poster f={f} small /></div>
          <div className="grow"><b>{f.t}</b><small>{f.y} · {f.m} daqiqa · ★ {f.r}</small><br /><small>{f.d}</small></div><span className="tvnow">▶</span></button>))}</div>
      <p className="note">Barcha filmlar ommaviy mulk (public domain), manba: archive.org.</p>
    </>
  );
}

function rankFilm(f, i) {
  return (
    <button key={f.code} className="rank" onClick={() => filmSheet(f.code)}><span className="no">{i + 1}</span><div className="pw"><Poster f={f} small /></div>
      <div className="grow"><b>{f.t}</b><small>{f.y} · {genres(f)}</small><div className="price">★ {f.r} <small className="mut">IMDb</small></div></div></button>
  );
}
export function TopFilms() {
  const T = topFilms(), N = FILMS.filter((f) => f.now);
  return (
    <>
      <div className="panel" style={{ background: "linear-gradient(135deg,#7a0a1a,#ffb21c)", border: 0 }}><h3>🏆 Top kinolar</h3><p style={{ margin: 0 }}>Barcha davrlarning eng yuqori baholangan filmlari, IMDb reytingi bo'yicha.</p></div>
      <h2>Hozir kinoteatrlarda<small>{N.length}</small></h2>
      <div className="hstrip">{N.map((f) => <button key={f.code} className="film" onClick={() => filmSheet(f.code)}><Poster f={f} /><small>{f.y} · {genres(f)}</small></button>)}</div>
      <h2>Top {T.length}<small>IMDb</small></h2><div className="list">{T.map(rankFilm)}</div>
      <h2>Bepul klassika<small>archive.org</small></h2><div className="list">{FILMS.filter((f) => f.pd).sort((a, b) => b.r - a.r).map(rankFilm)}</div>
    </>
  );
}

/* ---------------- Musiqa ---------------- */
function useMus() { useSyncExternalStore(MUS.subscribe, () => MUS.on + ":" + MUS.cur); }
export function MusicBtn() {
  useMus();
  return <button className={`cb music ${MUS.on ? "on" : ""}`} data-mus="1" aria-label="Musiqa" onClick={() => { MUS.set(!MUS.on); ui.toast(MUS.on ? "🎵 " + MUS.tracks[MUS.cur].n : "Musiqa o'chirildi"); }}><Icon id="music" c="currentColor" /></button>;
}
export function Music() {
  useMus();
  const [q, setQ] = useState("");
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const audio = useRef(null);
  useEffect(() => () => { if (audio.current) audio.current.pause(); }, []);
  const search = async (e) => {
    e.preventDefault(); if (!q.trim()) return;
    setBusy(true);
    try { setRes((await api.get("music?q=" + encodeURIComponent(q.trim()))).list || []); } catch (x) { setRes([]); }
    setBusy(false);
  };
  const prev = (i) => {
    const s = res[i];
    if (audio.current && playing === i) { audio.current.pause(); setPlaying(-1); return; }
    if (audio.current) audio.current.pause();
    if (MUS.on) MUS.set(false);
    audio.current = new Audio(s.p); audio.current.onended = () => setPlaying(-1);
    audio.current.play().catch(() => ui.toast("Ijro etib bo'lmadi"));
    setPlaying(i);
  };
  const T = MUS.tracks, c = MUS.cur, tr = T[c];
  return (
    <>
      <div className="panel"><b style={{ display: "block", marginBottom: 8 }}>🔎 Qo'shiq qidirish</b>
        <form className="row" style={{ gap: 8 }} onSubmit={search}><input className="in grow" type="search" placeholder="Ijrochi yoki qo'shiq nomi" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" /><button className="btn p" type="submit">Qidirish</button></form>
        {busy ? <p className="mut small" style={{ margin: "10px 0 0" }}>Qidirilmoqda…</p> : res ? (res.length ? <>
          <div className="list" style={{ marginTop: 10 }}>{res.map((s, i) => (
            <button key={i} className="li" onClick={() => prev(i)}><img src={s.img} alt="" width="48" height="48" style={{ borderRadius: 10, flex: "none", objectFit: "cover", background: "#ffffff14" }} />
              <div className="grow"><b>{s.t}</b><small>{s.a}{s.al ? " · " + s.al : ""}</small></div><span className="tvnow">{playing === i ? "⏸ Pauza" : "▶ 30s"}</span></button>))}</div>
          <p className="note">30 soniyalik rasmiy parcha (Deezer).</p></> : <p className="mut small" style={{ margin: "10px 0 0" }}>Hech narsa topilmadi.</p>) : null}
      </div>
      <h2>Fon kuylari</h2>
      <div className="player" style={{ background: `linear-gradient(135deg,${tr.g[0]},${tr.g[1]})` }}><div className={`disc ${MUS.on ? "spin" : ""}`}><Icon id="music" w={1.6} /></div>
        <div className="grow"><small>{MUS.on ? "Hozir chalinmoqda" : "To'xtatilgan"}</small><b>{tr.n}</b><span>{tr.a}</span></div></div>
      <div className={`eq ${MUS.on ? "on" : ""}`} aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div>
      <div className="pctl" data-mus="1"><button className="btn" aria-label="Oldingi" onClick={() => MUS.play((c - 1 + T.length) % T.length)}>⏮</button>
        <button className="btn p" onClick={() => MUS.set(!MUS.on)}>{MUS.on ? "⏸ Pauza" : "▶ Chalish"}</button>
        <button className="btn" aria-label="Keyingi" onClick={() => MUS.play((c + 1) % T.length)}>⏭</button></div>
      <h2>Qo'shiqlar<small>{T.length}</small></h2>
      <div className="list" data-mus="1">{T.map((x, i) => (
        <button key={i} className={`li ${i === c ? "cur" : ""}`} onClick={() => MUS.play(i)}><div className="ic" style={{ background: `linear-gradient(135deg,${x.g[0]},${x.g[1]})` }}>{i === c && MUS.on ? <Icon id="music" /> : i + 1}</div>
          <div className="grow"><b>{x.n}</b><small>{x.a}</small></div><span className="mut small">♪</span></button>))}</div>
      <p className="note">Ichki kuylar xalq mulki, sayt ularni o'zi chaladi.</p>
      <h2>Kayfiyat bo'yicha</h2>
      <p className="mut">Kayfiyatingizni tanlang: YouTube'da mos qo'shiqlar ochiladi.</p>
      <div className="grid">{MUSIC.map((m) => (
        <a key={m.n} className="tile" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(m.q)}`} target="_blank" rel="noopener" style={{ textDecoration: "none", color: "#fff", minHeight: 120, background: `linear-gradient(135deg,${m.c[0]},${m.c[1]})` }}><Star /><b style={{ fontSize: 19 }}>{m.n}</b><span className="d">YouTube'da ochish ↗</span></a>))}</div>
    </>
  );
}

/* ---------------- TV ---------------- */
const tvLS = (k, d) => { try { return JSON.parse(localStorage.getItem("zr_tv_" + k)) ?? d; } catch (e) { return d; } };
const tvSet = (k, v) => { try { localStorage.setItem("zr_tv_" + k, JSON.stringify(v)); } catch (e) { /* to'la */ } };
const tvSrc = (c, auto) => `https://www.youtube.com/embed/live_stream?channel=${c.yt}&autoplay=${auto ? 1 : 0}&playsinline=1&rel=0&modestbranding=1`;
const TvLogo = ({ c, s = 46 }) => <div className="tvlogo" style={{ width: s, height: s, background: `linear-gradient(135deg,${c.c[0]},${c.c[1]})` }}><b style={{ fontSize: c.ab.length > 3 ? 12 : 15 }}>{c.ab}</b><i>{c.l}</i></div>;
export function TV() {
  const [cur, setCur] = useState(() => TV_CH.find((c) => c.id === tvLS("last", "uz24")) || TV_CH[0]);
  const [auto, setAuto] = useState(false);
  const [fav, setFav] = useState(() => tvLS("fav", []));
  const [cat, setCat] = useState("all");
  const play = (c) => { setCur(c); setAuto(true); tvSet("last", c.id); haptic(); };
  const togFav = (id) => { const f = fav.includes(id) ? fav.filter((x) => x !== id) : [...fav, id]; setFav(f); tvSet("fav", f); ui.toast(f.includes(id) ? "★ Sevimlilarga qo'shildi" : "Sevimlilardan olindi"); };
  const step = (d) => { const i = TV_CH.indexOf(cur), n = TV_CH.length; play(TV_CH[(i + d + n) % n]); };
  const L = TV_CH.filter((c) => cat === "all" || (cat === "fav" ? fav.includes(c.id) : c.cat === cat));
  return (
    <>
      <div className="tvwrap"><div className="tvp"><iframe key={cur.id + auto} src={tvSrc(cur, auto)} title={cur.n + " jonli efir"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>
        <div className="tvbar"><TvLogo c={cur} s={40} /><div className="grow"><b>{cur.n}</b><small>{cur.d}</small></div>
          <button className="tvb" onClick={() => step(-1)} aria-label="Oldingi kanal">‹</button><button className="tvb" onClick={() => step(1)} aria-label="Keyingi kanal">›</button>
          <button className="tvb" onClick={() => togFav(cur.id)} aria-label="Sevimli">{fav.includes(cur.id) ? "★" : "☆"}</button></div></div>
      <div className="chips" style={{ marginTop: 12 }}>{TV_CATS.map(([k, l]) => <button key={k} className={`chip ${cat === k ? "on" : ""}`} onClick={() => setCat(k)}>{l}</button>)}</div>
      <div className="tvlist">{L.length ? L.map((c) => (
        <div key={c.id} className={`tvrow ${c.id === cur.id ? "on" : ""}`} role="button" tabIndex={0} onClick={() => play(c)}><TvLogo c={c} /><div className="grow"><b>{c.n}</b><small>{c.d}</small></div>
          {c.id === cur.id ? <span className="tvnow">▶ Efirda</span> : c.ev ? <span className="tvev">o'yinda</span> : <span className="tvlive">● LIVE</span>}
          <button className="tvfav" onClick={(e) => { e.stopPropagation(); togFav(c.id); }} aria-label="Sevimli">{fav.includes(c.id) ? "★" : "☆"}</button></div>))
        : <p className="mut" style={{ textAlign: "center", padding: "20px 0" }}>{cat === "fav" ? "Hali sevimli kanal yo'q. Kanal yonidagi ☆ ni bosing." : "Kanal yo'q"}</p>}</div>
      <p className="note">Kanallar o'zlarining rasmiy YouTube jonli efiridan ko'rsatiladi. Efir ko'rinmasa, kanal hozir efirda emas.</p>
    </>
  );
}

/* ---------------- Kitoblar va o'quvchi ---------------- */
const rdLoad = () => { try { return JSON.parse(localStorage.getItem("zr_rd") || "{}"); } catch (e) { return {}; } };
const rdSave = (m) => { try { localStorage.setItem("zr_rd", JSON.stringify(m)); } catch (e) { /* to'la */ } };
const rdSet = () => { const d = { fs: 19, th: "sepia", ff: "serif" }; try { return { ...d, ...JSON.parse(localStorage.getItem("zr_rds") || "{}") }; } catch (e) { return d; } };
function rdPct(b) { const r = RD[b.n], p = rdLoad()[b.n]; if (!r || !p) return 0; return Math.min(100, Math.round((((p.i || 0) + ((p.k || 0) + (p.y || 0)) / (p.np || 1)) / r.ch.length) * 100)); }

function Reader({ k }) {
  const b = BOOKS[k], r = RD[b.n];
  const saved = rdLoad()[b.n] || {};
  const [pos, setPos] = useState({ i: Math.min(saved.i || 0, r.ch.length - 1), part: saved.k || 0 });
  const [parts, setParts] = useState(null);
  const [error, setError] = useState(false);
  const [panel, setPanel] = useState(null);
  const [st, setSt] = useState(rdSet);
  const body = useRef(null), bar = useRef(null), firstY = useRef(saved.y || 0);
  useEffect(() => {
    let alive = true; setParts(null); setError(false);
    rdFetch(r, r.ch[pos.i][0]).then((p) => { if (alive) setParts(p); }).catch(() => alive && setError(true));
    return () => { alive = false; };
  }, [pos.i]);
  const np = parts ? parts.length : 1, part = Math.min(pos.part, np - 1);
  const y = () => { const e = body.current; return e && e.scrollHeight > e.clientHeight ? Math.min(1, e.scrollTop / (e.scrollHeight - e.clientHeight)) : 0; };
  const mark = () => { const m = rdLoad(); m[b.n] = { i: pos.i, k: part, np, y: +y().toFixed(3), t: Date.now() }; rdSave(m); if (bar.current) bar.current.style.width = (((pos.i + (part + y()) / np) / r.ch.length) * 100).toFixed(1) + "%"; };
  useEffect(() => {
    if (!parts || !body.current) return;
    const e = body.current;
    e.scrollTop = firstY.current ? firstY.current * (e.scrollHeight - e.clientHeight) : 0; firstY.current = 0; mark();
  }, [parts, part]);
  const stepPos = (d) => {
    haptic();
    if (d > 0) { if (part < np - 1) setPos({ i: pos.i, part: part + 1 }); else if (pos.i < r.ch.length - 1) setPos({ i: pos.i + 1, part: 0 }); }
    else { if (part > 0) setPos({ i: pos.i, part: part - 1 }); else if (pos.i > 0) setPos({ i: pos.i - 1, part: 0 }); }
  };
  const finish = () => { const key = "b" + k; if (!getS().read.includes(key)) { set((s) => { s.read.push(key); }); addPoints(10, "kitob o'qildi"); } const m = rdLoad(); delete m[b.n]; rdSave(m); ui.toast("🎉 Tabriklaymiz! Kitob o'qib tugatildi"); ui.closeOverlay(); };
  const setOpt = (key, v) => { const s = { ...st }; if (key === "fs") s.fs = Math.max(14, Math.min(30, s.fs + v)); else s[key] = v; setSt(s); try { localStorage.setItem("zr_rds", JSON.stringify(s)); } catch (e) { /* to'la */ } };
  const last = pos.i === r.ch.length - 1 && part === np - 1, first = pos.i === 0 && part === 0;
  return (
    <div id="reader" className={`rd-${st.th}${st.ff === "sans" ? " rd-sans" : ""}`} style={{ "--fs": st.fs + "px" }} role="dialog" aria-label={b.n}>
      <div className="rd-top"><button className="rd-b" aria-label="Yopish" onClick={() => { mark(); ui.closeOverlay(); }}>✕</button>
        <div className="rd-t"><b>{b.n}</b><small>{r.ch[pos.i][1]} · {pos.i + 1}/{r.ch.length}</small></div>
        <button className="rd-b" aria-label="Mundarija" onClick={() => setPanel("toc")}>☰</button><button className="rd-b" aria-label="Matn sozlamalari" onClick={() => setPanel("opt")}>Aa</button></div>
      <div className="rd-pg"><i ref={bar} /></div>
      <div className="rd-body" ref={body} onScroll={mark}>
        {error ? <div className="rd-load">⚠️ Matn yuklanmadi. Internetni tekshiring.<br /><button className="btn p sm" style={{ marginTop: 12 }} onClick={() => setPos({ ...pos })}>Qayta urinish</button></div>
          : !parts ? <div className="rd-load"><div className="rd-spin" />Yuklanmoqda…</div>
            : <article dangerouslySetInnerHTML={{ __html: (part === 0 ? `<h2 class="rd-h">${r.ch[pos.i][1]}</h2>` : `<p class="rd-cont">${r.ch[pos.i][1]} · davomi (${part + 1}/${np})</p>`) + parts[part] }} />}
        {parts ? <div className="rd-nav"><button className="btn" disabled={first} onClick={() => stepPos(-1)}>‹ Oldingi</button>
          {last ? <button className="btn p" onClick={finish}>✓ Tugatdim</button> : <button className="btn p" onClick={() => stepPos(1)}>{part < np - 1 ? "Davomi ›" : "Keyingi bob ›"}</button>}</div> : null}
        <p className="rd-src">{b.a} · ommaviy mulk (public domain). Matn manbasi: Wikisource{r.lang ? " · " + r.lang : ""}.</p>
      </div>
      {panel ? <div id="rdpan" onClick={(e) => { if (e.target.id === "rdpan") setPanel(null); }}><div className="rd-sh">
        <div className="rd-shh"><b>{panel === "toc" ? "Mundarija" : "Matn"}</b><button className="rd-b" aria-label="Yopish" onClick={() => setPanel(null)}>✕</button></div>
        {panel === "toc" ? <div className="rd-toc">{r.ch.map((c, i) => <button key={i} className={i === pos.i ? "on" : ""} onClick={() => { setPanel(null); setPos({ i, part: 0 }); }}>{c[1]}{i === pos.i ? " · hozir" : ""}</button>)}</div> : <>
          <p className="rd-l">Harf o'lchami</p><div className="rd-row"><button className="btn" onClick={() => setOpt("fs", -1)}>A−</button><b style={{ minWidth: 52, textAlign: "center" }}>{st.fs}</b><button className="btn" onClick={() => setOpt("fs", 1)}>A+</button></div>
          <p className="rd-l">Fon</p><div className="rd-row">{[["light", "Oq"], ["sepia", "Sepiya"], ["dark", "Tungi"]].map(([k2, l]) => <button key={k2} className={`btn rd-th rd-${k2} ${st.th === k2 ? "on" : ""}`} onClick={() => setOpt("th", k2)}>{l}</button>)}</div>
          <p className="rd-l">Shrift</p><div className="rd-row">{[["serif", "Kitobiy"], ["sans", "Oddiy"]].map(([k2, l]) => <button key={k2} className={`btn ${st.ff === k2 ? "p" : ""}`} onClick={() => setOpt("ff", k2)}>{l}</button>)}</div></>}
      </div></div> : null}
    </div>
  );
}
export function openReader(k) { const b = BOOKS[+k]; if (!b || !RD[b.n]) { ui.toast("Bu kitob ilovada o'qish uchun mavjud emas"); return; } haptic(); ui.openOverlay(<Reader k={+k} />); }

function ReadBtn({ b, k }) {
  if (!RD[b.n]) return null;
  const p = rdPct(b), st = rdLoad()[b.n];
  return <button className="btn sm p" onClick={() => openReader(k)}>📖 {st ? `Davom etish${p ? ` · ${p}%` : ""}` : "O'qish"}</button>;
}
export function Books() {
  return (
    <>
      <p className="mut">O'zbek va jahon adabiyotining sevimli asarlari. 📖 "O'qish" tugmasi bor kitoblarni shu yerning o'zida bepul o'qiysiz: qayerda to'xtaganingiz eslab qolinadi.</p>
      <div className="list">{BOOKS.map((b, i) => (
        <div key={b.n} className="li"><BookCover b={b} w={58} /><div className="grow"><b>{b.n}</b><small>{b.a} · {b.y}</small><br /><small>{b.d}</small>
          <div className="row" style={{ gap: 6, marginTop: 8 }}><ReadBtn b={b} k={i} /></div></div></div>))}</div>
    </>
  );
}
export function TopBooks() {
  const S = useS();
  const U = BOOKS.filter((b) => !b.w), W = BOOKS.filter((b) => b.w), done = BOOKS.filter((b, k) => S.read.includes("b" + k)).length;
  const toggle = (k) => { const key = "b" + k; if (S.read.includes(key)) set((s) => { s.read = s.read.filter((x) => x !== key); }); else { set((s) => { s.read.push(key); }); addPoints(10, "kitob o'qildi"); } };
  const row = (b, i) => { const k = BOOKS.indexOf(b), rd = S.read.includes("b" + k); return (
    <div key={b.n} className="rank"><span className="no">{i + 1}</span><BookCover b={b} /><div className="grow"><b>{b.n}</b><small>{b.a} · {b.y}</small><br /><small>{b.d}</small>
      <div className="row" style={{ gap: 6, marginTop: 8 }}><ReadBtn b={b} k={k} /><button className={`btn sm ${rd ? "ok" : ""}`} onClick={() => toggle(k)}>{rd ? "✓ O'qilgan" : "+ O'qidim"}</button></div></div></div>); };
  return (
    <>
      <div className="panel" style={{ background: "linear-gradient(135deg,#3a1a0c,#c98a3c)", border: 0 }}><h3>🏆 Top kitoblar</h3><p style={{ margin: 0 }}>Har kim o'qishi kerak bo'lgan o'zbek va jahon adabiyoti durdonalari.</p></div>
      <div className="stat"><div><b>{done}</b><small>o'qilgan</small></div><div><b>{BOOKS.length}</b><small>kitob</small></div><div><b>{Math.round((done / BOOKS.length) * 100)}%</b><small>maqsad</small></div></div>
      <h2>🇺🇿 O'zbek adabiyoti<small>Top {U.length}</small></h2><div className="list">{U.map(row)}</div>
      <h2>🌍 Jahon adabiyoti<small>Top {W.length}</small></h2><div className="list">{W.map(row)}</div>
      <p className="note">"O'qidim" belgisi uchun +10 ball.</p>
    </>
  );
}

/* ---------------- Hikoyalar ---------------- */
function StorySheet({ i }) {
  const s = STORIES[i];
  useEffect(() => () => stopSpeak(), []);
  return (
    <>
      <div className="sh-art" style={{ background: `linear-gradient(135deg,${s.c[0]},${s.c[1]})` }}><Star /><b>{s.n}</b></div>
      <button className="btn w" style={{ margin: "0 0 12px" }} onClick={() => speak(s.n + ". " + s.x, getS().lang) || ui.toast("Ovozli o'qish bu brauzerda yo'q")}>🔊 Ovozda tinglash</button>
      <div className="read">{s.x}</div>
    </>
  );
}
export function Stories() {
  const S = useS();
  const open = (i) => { if (!S.read.includes(i)) { set((s) => { s.read.push(i); }); addPoints(5, "hikoya o'qildi"); } ui.openSheet(<StorySheet i={i} />); };
  return (
    <div className="list">{STORIES.map((s, i) => (
      <button key={i} className="li" onClick={() => open(i)}><div className="ic" style={{ background: `linear-gradient(135deg,${s.c[0]},${s.c[1]})` }}><Icon id="stories" /></div>
        <div className="grow"><b>{s.n}</b><small>{s.t}{S.read.includes(i) ? " · ✓ o'qilgan" : ""}</small></div><span className="mut">›</span></button>))}</div>
  );
}

