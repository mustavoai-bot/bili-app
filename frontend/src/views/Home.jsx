import { useState } from "react";
import { ALL_SECTIONS, BOOKS, BRAND, FILMS, FOOD_TILE, GENRES, GROUPS, HUBS, MEDIA_IDS, NEWS_FEED, PRODUCTS, PROMOS, RECIPES, RESTS, SECTIONS } from "../data.js";
import { BookCover, Hero, Icon, Logo, Poster, Star, Tile, go } from "../components/ui.jsx";
import { useFetch } from "../lib/hooks.js";
import { claimDaily, dayStr, levelOf, set, t, useS } from "../lib/store.js";
import { confetti } from "../lib/effects.js";
import { ui } from "../lib/ui.js";
import { filmSheet, topFilms } from "./MediaViews.jsx";
import { prodRow } from "./ShopViews.jsx";
import { LEVELS } from "../data.js";
import { inviteSheet } from "./AccountViews.jsx";

export const todayFilm = () => { const d = new Date(); return FILMS[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % FILMS.length]; };
const MON = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];

export function useNews() {
  const N = useFetch("news", 300000);
  const feed = NEWS_FEED.map((n) => ({ text: n.t, at: Date.parse(n.d) || Date.now(), src: n.s || "", link: n.l || "" }));
  const own = ((N && N.own) || []).map((n) => ({ text: n.t, at: Date.parse(n.at), src: BRAND, link: n.l }));
  const rss = ((N && N.items) || []).map((n, i) => ({ text: n.t, at: Date.now() - i * 60000, src: "Kun.uz", link: n.l }));
  const seen = new Set();
  return [...own, ...rss, ...feed].filter((n) => n.text && !seen.has(n.text) && seen.add(n.text)).sort((a, b) => b.at - a.at);
}

export function MeCard() {
  const S = useS();
  const li = levelOf(S.points), nx = LEVELS[li + 1];
  const pct = nx ? Math.round(((S.points - LEVELS[li]) / (nx - LEVELS[li])) * 100) : 100;
  const claimed = S.last === dayStr();
  const streak = S.last === dayStr() || S.last === dayStr(new Date(Date.now() - 864e5)) ? S.streak : 0;
  return (
    <div className="me rv">
      <div className="row"><div className="lvl">{li + 1}</div>
        <div className="mi grow"><b>{t("lv")[li]}</b><small>🔥 {streak} {t("streak")}</small></div>
        <div className="pts"><b>{S.points}</b><small>{t("pts")}</small></div></div>
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
      <div className="bl"><span>{nx ? t("next")(nx - S.points) : t("max")}</span><span>{nx || ""}</span></div>
      <div className="macts">
        <button className={`mb ${claimed ? "" : "hot"}`} disabled={claimed} onClick={() => { const g = claimDaily(); if (g) { confetti(S.anim); ui.toast(t("got")(g)); } }}>{claimed ? t("giftDone") : t("gift")}</button>
        <button className="mb" onClick={inviteSheet}>{t("invite")}</button>
      </div>
    </div>
  );
}

export function Hubs() {
  return (
    <div className="hubs h6">
      {HUBS.map((h) => (
        <button key={h.id} className="hub" onClick={() => go(h.id)} style={{ background: `linear-gradient(135deg,${h.g[0]},${h.g[1]})`, "--sh": h.g[0], color: h.ink || undefined }}>
          <Icon id={h.ic} c={h.ink || "#fff"} w={1.6} /><b>{h.n}</b><small>{h.d}</small>
        </button>
      ))}
    </div>
  );
}

function Ticker({ news }) {
  const n = news.slice(0, 6);
  if (!n.length) return null;
  const txt = n.map((x) => x.text).join("     •     ");
  return <div className="tick"><b>YANGI</b><div><span style={{ "--d": Math.max(16, Math.round(txt.length / 5)) + "s" }}>{txt}</span></div></div>;
}

export function Board() {
  const B = useFetch("board", 60000);
  const top = (B && B.top) || [];
  if (!top.length) return null;
  return (
    <>
      <h2>{t("top")}</h2>
      <div className="panel lb2" style={{ padding: "4px 0" }}>
        {top.slice(0, 10).map((r, i) => <div key={i} className={`lr ${r.me ? "me2" : ""}`}><span className="n">{i + 1}</span><span>{r.n}</span><b>⭐ {r.p}</b></div>)}
      </div>
    </>
  );
}

export function NewsList({ news, max = 6 }) {
  return (
    <div className="list">
      {news.length ? news.slice(0, max).map((n, i) => {
        const inner = (<><div className="ic" style={{ background: "linear-gradient(135deg,#ff2d75,#ff9a1f)" }}>{new Date(n.at).getDate()}<br />{MON[new Date(n.at).getMonth()]}</div>
          <div className="grow"><b>{n.text}</b>{n.src ? <small>{n.src}{n.link ? " ↗" : ""}</small> : null}</div></>);
        return n.link
          ? <a key={i} className="li" href={n.link} target="_blank" rel="noopener" style={{ textDecoration: "none", color: "inherit" }}>{inner}</a>
          : <div key={i} className="li">{inner}</div>;
      }) : <div className="empty">{t("noNews")}</div>}
    </div>
  );
}

function TopHome() {
  const T = topFilms().slice(0, 8), B = BOOKS.slice(0, 8);
  return (
    <>
      <h2>🏆 Top kinolar<small><button className="chip" onClick={() => go("topfilms")} style={{ minHeight: 30, padding: "4px 12px" }}>Hammasi ›</button></small></h2>
      <div className="hstrip">{T.map((f, i) => (
        <button key={f.code} className="film" onClick={() => filmSheet(f.code)}><div style={{ position: "relative" }}><Poster f={f} small /><span className="rk">{i + 1}</span></div><b className="ft">{f.t}</b><small>{f.y} · ★ {f.r}</small></button>))}</div>
      <h2>📚 Top kitoblar<small><button className="chip" onClick={() => go("topbooks")} style={{ minHeight: 30, padding: "4px 12px" }}>Hammasi ›</button></small></h2>
      <div className="hstrip">{B.map((b, i) => (
        <button key={b.n} className="film" onClick={() => go("topbooks")}><div style={{ position: "relative" }}><BookCover b={b} w={104} /><span className="rk">{i + 1}</span></div><b className="ft">{b.n}</b><small>{b.a}</small></button>))}</div>
    </>
  );
}

export function Home() {
  const S = useS();
  const news = useNews();
  const f = todayFilm();
  const pins = S.pins.map((id) => ALL_SECTIONS().find((s) => s.id === id)).filter(Boolean);
  return (
    <>
      <Ticker news={news} />
      <Hubs />
      <MeCard />
      {pins.length ? <><h2>Mening bo'limlarim</h2><div className="chips">{pins.map((s) => <button key={s.id} className="chip" onClick={() => go(s.id)}>{s.n}</button>)}</div></> : null}
      <div style={{ marginTop: 14 }}><Tile s={FOOD_TILE} cls="hero" /></div>
      <h2>{t("today")}<small>#{f.code}</small></h2>
      <button className="li" onClick={() => filmSheet(f.code)}><div style={{ width: 64, flex: "none" }}><Poster f={f} small /></div>
        <div className="grow"><b>{f.t}</b><small>{f.y} · {f.g.map((g) => GENRES[g]).join(", ")}{f.r ? " · ★ " + f.r : ""}</small><br /><small>{f.d}</small></div></button>
      <TopHome />
      <h2>{t("promo")}</h2>
      <div className="car">{PROMOS.map((p) => (
        <Tile key={p.id} s={{ ...p, ink: p.gold ? "#ffc542" : "#fff" }}><span className="go" style={p.gold ? { background: "#ffc542", color: "#1a1300" } : null}>{t(p.id === "donate" ? "open" : "join")} →</span></Tile>))}</div>
      <h2>{t("news")}</h2>
      <NewsList news={news} />
      <h2>{t("all")}<small>{SECTIONS.length + 4}</small></h2>
      <div className="grid">{SECTIONS.map((s) => <Tile key={s.id} s={s} />)}</div>
      <Board />
    </>
  );
}

export function Sections() {
  const [q, setQ] = useState("");
  const all = ALL_SECTIONS();
  const ql = q.trim().toLowerCase();
  const found = ql ? all.filter((s) => (s.n + " " + s.d + " " + s.id).toLowerCase().includes(ql)) : null;
  return (
    <>
      <label className="srch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input className="in" type="search" placeholder={t("search")} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" /></label>
      {found ? (found.length ? <div className="grid" style={{ marginTop: 12 }}>{found.map((s) => <Tile key={s.id} s={s} wide={0} />)}</div> : <div className="empty">{t("nothing")}</div>)
        : GROUPS.map(([g, ids]) => (
          <div key={g}><div className="grp">{g}</div><div className="grid">{ids.map((id) => all.find((s) => s.id === id)).filter(Boolean).map((s) => <Tile key={s.id} s={s} wide={0} />)}</div></div>))}
    </>
  );
}

const pick = (ids) => ids.map((id) => ALL_SECTIONS().find((s) => s.id === id)).filter(Boolean);
const SubTile = (o) => <Tile key={o.n} s={{ ...o, id: o.go }} wide={o.wide ? 1 : 0} onClick={() => { if (o.cat) set((s) => { s.storeCat = o.cat; }); go(o.go); }} />;

export function MediaHub() {
  const f = todayFilm();
  return (
    <>
      <div className="tile hero" style={{ background: "linear-gradient(135deg,#7a2bff,#ff2d75)", color: "#fff", "--sh": "#7a2bff" }}><Star /><div className="brand"><Logo c="#fff" /><div>{BRAND}<em>Media</em></div></div><b>Media markazi</b><span className="d">Kinolar, musiqa, jonli TV, kitoblar va hikoyalar bir joyda</span></div>
      <h2>{t("today")}<small>#{f.code}</small></h2>
      <button className="li" onClick={() => filmSheet(f.code)}><div style={{ width: 64, flex: "none" }}><Poster f={f} small /></div><div className="grow"><b>{f.t}</b><small>{f.y}{f.r ? " · ★ " + f.r : ""}</small><br /><small>{f.d}</small></div></button>
      <div className="grid" style={{ marginTop: 14 }}>
        {SubTile({ go: "topfilms", n: "Top kinolar", d: "IMDb reytingi bo'yicha", ic: "star", g: ["#7a0a1a", "#ffb21c"], lab: "Top" })}
        {SubTile({ go: "topbooks", n: "Top kitoblar", d: "O'zbek va jahon durdonalari", ic: "books", g: ["#3a1a0c", "#c98a3c"], lab: "Top" })}
      </div>
      <div className="grid" style={{ marginTop: 12 }}>{pick(MEDIA_IDS).map((s, i) => <Tile key={s.id} s={s} wide={i === 0 ? 1 : 0} />)}</div>
    </>
  );
}

export function PlayHub() {
  return (
    <>
      <Hero g={["#ff5a1f", "#ffb347"]} label="O'yinlar" title="O'yinlar markazi" desc="Omad o'yinlari, viktorinalar va davra o'yinlari — ball yig'ing, reytingga chiqing" ic="games" />
      <div className="grid" style={{ marginTop: 12 }}>{pick(["luck", "kquiz", "quiz", "games", "mafia", "bunker", "driving"]).map((s, i) => <Tile key={s.id} s={s} wide={i === 0 ? 1 : 0} />)}</div>
      <button className="btn w" onClick={() => go("account")} style={{ marginTop: 12 }}>🏆 Reyting va ballarim</button>
    </>
  );
}

export function ShopHub() {
  const cnt = (c) => PRODUCTS.filter((p) => p.cat === c).length + " ta mahsulot";
  const T = [
    { go: "store", cat: "phone", n: "Smartfonlar", d: cnt("phone"), ic: "store", g: ["#0b5cff", "#22c1ff"], lab: "Store", wide: 1 },
    { go: "store", cat: "audio", n: "Audio", d: cnt("audio"), ic: "music", g: ["#8e3cff", "#d784ff"], lab: "Store" },
    { go: "store", cat: "watch", n: "Soatlar", d: cnt("watch"), ic: "bolt", g: ["#00b86b", "#3ef0a0"], ink: "#04210f", lab: "Store" },
    { go: "store", cat: "power", n: "Powerbank", d: cnt("power"), ic: "bolt", g: ["#ff7a1f", "#ffb21c"], ink: "#1d1100", lab: "Store" },
    { go: "store", cat: "acc", n: "Aksessuarlar", d: cnt("acc"), ic: "store", g: ["#5a6b8c", "#a9b8d6"], lab: "Store" },
    { go: "perfume", n: "Atirlar", d: "Asl parfyumlar · " + cnt("perfume"), ic: "perfume", g: ["#3a1a0c", "#b8692e"], lab: "Atirlar", wide: 1 },
    { go: "store", cat: "all", n: "Barcha mahsulotlar", d: PRODUCTS.length + " ta mahsulot", ic: "cart", g: ["#1a1f5c", "#5a6cff"], lab: "Store" },
    { go: "donate", n: "Donat", d: "Loyihani qo'llab-quvvatlang", ic: "donate", g: ["#0d0b2a", "#3b1d6e"], ink: "#ffc542", lab: "Donat" },
  ];
  const top = [...PRODUCTS].sort((a, b) => b.p - a.p).slice(0, 4);
  return (
    <div className="hubpage">
      <Hero g={["#0b5cff", "#22c1ff"]} label="Store" title="bili Store" desc="Birinchi 100 ta tovar o'z narxida · Parkent bo'ylab bepul yetkazish" ic="store" />
      <h2>Bo'limlar</h2><div className="grid">{T.map(SubTile)}</div>
      <h2>Ommabop<small>{top.length}</small></h2><div className="list">{top.map(prodRow)}</div>
    </div>
  );
}

export function EatHub() {
  const T = [
    { go: "food", n: "Taom yetkazish", d: RESTS.length + " ta restoran · 15–45 daqiqa", ic: "food", g: ["#9be000", "#e3ff6b"], ink: "#132000", lab: "Food", wide: 1 },
    { go: "recipes", n: "Retseptlar", d: RECIPES.length + " ta o'zbek taomi", ic: "recipes", g: ["#7fd400", "#2f8a3a"], lab: "Retseptlar" },
    { go: "calories", n: "Kaloriya", d: "Kunlik hisob", ic: "calories", g: ["#15c9a4", "#a9f5df"], ink: "#032a21", lab: "Kaloriya" },
  ];
  return (
    <div className="hubpage">
      <Hero g={["#ff7a1f", "#ffc542"]} label="Food" title="bili Food" desc="Fast food va milliy taomlar: Parkent bo'ylab 15–45 daqiqada" ic="food" />
      <h2>Restoranlar<small>{RESTS.length}</small></h2>
      <div className="list">{RESTS.map((r) => (
        <button key={r.id} className="li" onClick={() => { set((s) => { s.foodRest = r.id; s.foodZone = true; }); go("food"); }}>
          <div className="ic" style={{ background: `linear-gradient(135deg,${r.c[0]},${r.c[1]})` }}><Icon id="food" /></div><div className="grow"><b>{r.n}</b><small>{r.s}</small></div><span className="mut">›</span></button>))}</div>
      <h2>Boshqa</h2><div className="grid">{T.map(SubTile)}</div>
      <p className="note">Narxlar Toshkent bo'yicha o'rtacha (2026-yil dekabr), restoranga qarab farq qiladi. Taom rasmlari: Wikimedia Commons (CC BY / CC BY-SA).</p>
    </div>
  );
}
