import { useEffect, useRef, useState } from "react";
import { ADS, ALL_SECTIONS, BRAND, SECTIONS } from "./data.js";
import { Icon, Sheet, Toast, go, useUi } from "./components/ui.jsx";
import { NY_ON, makeSky, makeSnow } from "./lib/effects.js";
import { MUS } from "./lib/music.js";
import { session, t, useS } from "./lib/store.js";
import { ui } from "./lib/ui.js";
import { Home, MediaHub, PlayHub, Sections, ShopHub, EatHub } from "./views/Home.jsx";
import { Books, FreeFilms, Movies, Music, MusicBtn, Stories, TV, TopBooks, TopFilms } from "./views/MediaViews.jsx";
import { Currency, DailyHub, News, Prayer, Weather } from "./views/DailyViews.jsx";
import { Bunker, Games, KQuiz, Luck, Mafia, Quiz } from "./views/GameViews.jsx";
import { Cart, Donate, Food, Store, cartCount } from "./views/ShopViews.jsx";
import { Ads, Calories, Documents, Expenses, Help, Recipes } from "./views/ToolViews.jsx";
import { Account, Admin, Profile } from "./views/AccountViews.jsx";

const VIEWS = {
  home: Home, sections: Sections, media: MediaHub, daily: DailyHub, play: PlayHub, shop: ShopHub, eat: EatHub,
  movies: Movies, freefilms: FreeFilms, music: Music, tv: TV, books: Books, stories: Stories, topfilms: TopFilms, topbooks: TopBooks,
  weather: Weather, currency: Currency, prayer: Prayer, news: News,
  luck: Luck, kquiz: KQuiz, quiz: () => <Quiz kind="quiz" />, driving: () => <Quiz kind="driving" />, games: Games, mafia: Mafia, bunker: Bunker,
  store: () => <Store />, perfume: () => <Store perfume />, food: Food, cart: Cart, donate: Donate,
  recipes: Recipes, calories: Calories, expenses: Expenses, documents: Documents, ads: Ads, help: Help,
  profile: Profile, account: Account, admin: Admin,
};
const TITLES = { daily: "Kundalik", play: "O'yinlar", media: "Media", shop: "Store", eat: "Food", topfilms: "🏆 Top kinolar", topbooks: "🏆 Top kitoblar", admin: "Admin panel" };
const tabGroup = (r) => (["media", "topfilms", "topbooks", "movies", "freefilms", "music", "tv", "books", "stories"].includes(r) ? "media"
  : ["daily", "weather", "currency", "prayer", "news"].includes(r) ? "daily"
    : ["shop", "store", "perfume", "donate"].includes(r) ? "shop" : ["eat", "food", "recipes", "calories"].includes(r) ? "eat" : r);

const route = () => { const h = location.hash.slice(1).split(/[?&]/)[0]; return VIEWS[h] ? h : "home"; };

function useRoute() {
  const [r, setR] = useState(route);
  useEffect(() => {
    const f = () => { ui.closeSheet(); if (ui.overlay) ui.closeOverlay(); setR(route()); window.scrollTo(0, 0); };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return r;
}

function CartBtn() {
  const S = useS();
  const n = cartCount(S);
  return <button className="cb" onClick={() => go("cart")} aria-label="Savat" style={{ position: "relative" }}><Icon id="cart" c="currentColor" />{n ? <span className="badge cbadge">{n}</span> : null}</button>;
}

function Header({ r }) {
  const S = useS();
  const [sc, setSc] = useState(false);
  useEffect(() => { const f = () => setSc(scrollY > 24); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  const sec = ALL_SECTIONS().find((s) => s.id === r);
  const name = S.name || (session.user && session.user.name) || t("friend");
  return (
    <header className={`hd ${sc ? "sc" : ""}`}>
      {r === "home" ? <>
        <div className="t"><div className="logo-w">{BRAND.toUpperCase()}</div><h1>{t("hi")}, {name} 👋</h1><div className="sub">{t("sub")}</div></div>
        <MusicBtn /><CartBtn /><button className="cb" onClick={() => go("profile")} aria-label="Profil"><Icon id="user" c="currentColor" /></button>
      </> : <>
        <button className="back" aria-label="Orqaga" onClick={() => (history.length > 1 ? history.back() : go("home"))}>‹</button>
        <div className="t"><h1>{sec ? sec.n : TITLES[r] || t(r) || ""}</h1></div><MusicBtn />{r === "cart" ? null : <CartBtn />}
      </>}
    </header>
  );
}

function Tabs({ r }) {
  const [mini, setMini] = useState(false);
  useEffect(() => { let last = 0; const f = () => { const y = scrollY; setMini(y > 160 && y > last); last = y; }; addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { document.body.classList.toggle("mini", mini); }, [mini]);
  const g = tabGroup(r);
  const B = (id, ic, lb) => <button key={id} className={g === id ? "on" : ""} onClick={() => go(id)}><Icon id={ic} c="currentColor" /><span className="tl">{lb}</span></button>;
  return <nav className="tabs" aria-label="Menyu"><div className="in">{[B("home", "home", t("home")), B("media", "movies", "Media"), B("daily", "weather", "Kundalik"), B("shop", "store", "Store"), B("eat", "food", "Food")]}</div></nav>;
}

function AdBox() {
  const [i, setI] = useState(0);
  useEffect(() => { const tm = setInterval(() => { if (!document.hidden) setI((x) => x + 1); }, 6000); return () => clearInterval(tm); }, []);
  const k = i % ADS.length, a = ADS[k];
  return (
    <div className="adbox"><span className="lb3">REKLAMA</span><b>{a.t}</b><p>{a.x}</p>
      {a.url ? <a href={a.url} target="_blank" rel="noopener">{a.b || "Ochish"} →</a> : <button onClick={() => go(a.go || "ads")}>{a.b || "Batafsil"} →</button>}
      {ADS.length > 1 ? <div className="dots">{ADS.map((_, j) => <i key={j} className={j === k ? "on" : ""} />)}</div> : null}</div>
  );
}

function Background() {
  const S = useS();
  const sky = useRef(null), snow = useRef(null), skyR = useRef(null), snowR = useRef(null);
  useEffect(() => { skyR.current = makeSky(sky.current); snowR.current = makeSnow(snow.current); return () => { skyR.current.destroy(); snowR.current.destroy(); }; }, []);
  useEffect(() => { skyR.current.toggle(S.anim); snowR.current.toggle(S.anim); }, [S.anim]);
  return <><canvas id="sky" ref={sky} aria-hidden="true" /><canvas ref={snow} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", zIndex: 6, pointerEvents: "none" }} /></>;
}

function applyLook() {
  let L = { mode: "auto", ga: 0.35 };
  try { L = { ...L, ...JSON.parse(localStorage.getItem("zr_look") || "{}") }; } catch (e) { /* standart */ }
  const light = L.mode === "light" || (L.mode === "auto" && matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.style.setProperty("--ga", L.ga);
  document.body.classList.toggle("lt", light); document.documentElement.classList.toggle("lt", light);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = light ? "#e9eef8" : "#060a18";
}

function Splash() {
  const [out, setOut] = useState(false), [gone, setGone] = useState(false);
  useEffect(() => { const a = setTimeout(() => setOut(true), 1600), b = setTimeout(() => setGone(true), 2300); return () => { clearTimeout(a); clearTimeout(b); }; }, []);
  if (gone) return null;
  return (
    <div className={`splash ${out ? "out" : ""}`} aria-hidden="true" onClick={() => setOut(true)}>
      <div className="in"><div style={{ font: "800 72px/1 var(--sys)", color: "#fff", letterSpacing: "-.04em" }}>bili<span style={{ color: "#ff4d8d" }}>.</span></div>
        <small style={{ opacity: 1, animation: "none" }}>HAMMASI BIR JOYDA</small></div>
    </div>
  );
}

export default function App() {
  const r = useRoute();
  useUi();
  const View = VIEWS[r] || Home;
  const viewRef = useRef(null);
  useEffect(() => { applyLook(); addEventListener("bili-look", applyLook); MUS.boot(); return () => removeEventListener("bili-look", applyLook); }, []);
  useEffect(() => { if (NY_ON) document.body.classList.add("ny"); }, []);
  useEffect(() => {
    const sec = ALL_SECTIONS().find((s) => s.id === r);
    document.title = r === "home" ? "bili — kino, ob-havo, valyuta, namoz vaqtlari, o'yinlar" : (sec ? sec.n : TITLES[r] || r) + " · " + BRAND;
    const v = viewRef.current; if (v) { v.classList.remove("vin"); void v.offsetWidth; v.classList.add("vin"); v.querySelectorAll(".grid>.tile,.fgrid2>.fcard,.hubs>.hub").forEach((e, i) => e.style.setProperty("--i", Math.min(i, 14))); }
  }, [r]);
  return (
    <>
      <Background />
      <Splash />
      <div className="app">
        <Header r={r} />
        <main id="view" ref={viewRef} key={r}><View />{r === "admin" ? null : <AdBox />}</main>
      </div>
      <Tabs r={r} />
      <Sheet />
      <Toast />
      <canvas id="conf" aria-hidden="true" />
      {ui.overlay}
    </>
  );
}

export const SECTION_COUNT = SECTIONS.length;
