import { useState } from "react";
import { ALL_SECTIONS, PRN } from "../data.js";
import { ErrorBox, Hero, Loading, Tile, go } from "../components/ui.jsx";
import { useFetch, useTick } from "../lib/hooks.js";
import { fmt, set, useS } from "../lib/store.js";
import { haptic } from "../lib/ui.js";
import { NewsList, useNews } from "./Home.jsx";
import { useWeather } from "../lib/weather.js";

const CITIES = [["tsh", "Toshkent"], ["sam", "Samarqand"], ["bux", "Buxoro"], ["and", "Andijon"], ["far", "Farg'ona"], ["nam", "Namangan"], ["qar", "Qarshi"], ["ter", "Termiz"], ["jiz", "Jizzax"], ["gul", "Guliston"], ["nav", "Navoiy"], ["urg", "Urganch"], ["nuk", "Nukus"], ["tvl", "Nurafshon"]];
const UZD = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
const dayName = (d, i) => (i === 0 ? "Bugun" : i === 1 ? "Ertaga" : UZD[new Date(d + "T12:00:00").getDay()]);
const wear = (t) => (t < 0 ? "Issiq kurtka, shapka va qo'lqop kiying." : t < 10 ? "Kurtka kiying, havo sovuq." : t < 20 ? "Yengil kurtka yoki sviter yetadi." : t < 30 ? "Yengil kiyim — havo yoqimli." : "Juda issiq: suv iching, soyada yuring.");

function CityChips() {
  const S = useS();
  return <div className="chips" style={{ marginTop: 4 }}>{CITIES.map(([k, n]) => <button key={k} className={`chip ${k === S.city ? "on" : ""}`} onClick={() => { haptic(); set({ city: k }); }}>{n}</button>)}</div>;
}

export function prNext(t) {
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  for (const [k] of PRN) { if (k === "Sunrise") continue; const [h, mm] = t[k].split(":").map(Number); if (h * 60 + mm > m) return [k, h * 60 + mm - m]; }
  const [h, mm] = t.Fajr.split(":").map(Number); return ["Fajr", h * 60 + mm + 1440 - m];
}

export function Weather() {
  const S = useS();
  const W = useWeather(S.city);
  if (!W) return <><CityChips /><Loading text="Ob-havo yuklanmoqda…" /></>;
  if (!W.cur) return <><CityChips /><ErrorBox /></>;
  const c = W.cur;
  return (
    <>
      <CityChips />
      <div className="wxhero"><div className="wxic">{c.ic}</div><div className="grow"><small>{W.name} · hozir</small><b>{Math.round(c.t)}°</b><span>{c.tx}, his qilinishi {Math.round(c.f)}°</span></div></div>
      <div className="stat"><div><b>{c.h}%</b><small>namlik</small></div><div><b>{Math.round(c.w)}</b><small>shamol, km/soat</small></div><div><b>{W.days[0].sr}</b><small>quyosh chiqishi</small></div></div>
      <h2>Soatma-soat</h2><div className="wxhrs">{W.hours.map((h, i) => <div key={i}><small>{h.t}</small><span>{h.ic}</span><b>{Math.round(h.v)}°</b></div>)}</div>
      <h2>7 kunlik</h2>
      <div className="list">{W.days.map((d, i) => (
        <div key={d.d} className="li"><span className="wxdi">{d.ic}</span><div className="grow"><b>{dayName(d.d, i)}</b><small>{d.tx}{d.pr != null ? ` · yog'in ehtimoli ${d.pr}%` : ""}</small></div>
          <span className="wxt"><i>{Math.round(d.mn)}°</i> {Math.round(d.mx)}°</span></div>))}</div>
      <div className="panel" style={{ marginTop: 12 }}>👕 <b>Maslahat:</b> {wear(c.t)}</div>
      <p className="note">Manba: Open-Meteo. Har 10 daqiqada yangilanadi.</p>
    </>
  );
}

export function Currency() {
  const R = useFetch("rates", 1800000);
  const [cv, setCv] = useState(() => { try { return JSON.parse(localStorage.getItem("zr_cv")) || { a: "100", c: "USD", dir: "to" }; } catch (e) { return { a: "100", c: "USD", dir: "to" }; } });
  if (!R) return <Loading text="Kurslar yuklanmoqda…" />;
  if (!R.list) return <ErrorBox />;
  const upd = (o) => { const n = { ...cv, ...o }; setCv(n); try { localStorage.setItem("zr_cv", JSON.stringify(n)); } catch (e) { /* to'la */ } };
  const rt = R.list.find((x) => x.c === cv.c) || R.list[0];
  const n = parseFloat(String(cv.a).replace(/\s/g, "").replace(",", ".")) || 0, res = cv.dir === "to" ? n * rt.r : n / rt.r;
  return (
    <>
      <div className="panel cvbox"><b style={{ display: "block", marginBottom: 8 }}>🧮 Konvertor</b>
        <div className="row" style={{ gap: 8 }}><input className="in grow" inputMode="decimal" value={cv.a} onChange={(e) => upd({ a: e.target.value })} aria-label="Summa" />
          <select className="in" value={cv.c} onChange={(e) => upd({ c: e.target.value })} style={{ width: "auto" }} aria-label="Valyuta">{R.list.map((x) => <option key={x.c} value={x.c}>{x.f} {x.c}</option>)}</select></div>
        <button className="chip" style={{ margin: "10px 0" }} onClick={() => upd({ dir: cv.dir === "to" ? "from" : "to" })}>{cv.dir === "to" ? `${cv.c} → so'm` : `so'm → ${cv.c}`} ⇄</button>
        <div className="cvres">{cv.dir === "to" ? fmt(res) : (Math.round(res * 100) / 100).toLocaleString("ru-RU") + " " + cv.c}</div></div>
      <h2>Markaziy bank kursi<small>{R.date}</small></h2>
      <div className="list">{R.list.map((x) => (
        <button key={x.c} className="li" onClick={() => { upd({ c: x.c }); scrollTo({ top: 0, behavior: "smooth" }); }}><span className="cvf">{x.f}</span>
          <div className="grow"><b>1 {x.c}</b><small>{x.d > 0 ? "📈 +" : x.d < 0 ? "📉 " : "➖ "}{x.d ? Math.abs(x.d).toLocaleString("ru-RU") : "o'zgarmagan"}</small></div>
          <b className="cvr">{x.r.toLocaleString("ru-RU", { maximumFractionDigits: x.r < 10 ? 3 : 2 })} so'm</b></button>))}</div>
      <p className="note">Rasmiy kurs (cbu.uz). Banklarda sotish va olish kursi biroz farq qiladi.</p>
    </>
  );
}

export function Prayer() {
  const S = useS();
  useTick(30000);
  const P = useFetch("prayer?c=" + S.city, 1800000);
  if (!P) return <><CityChips /><Loading text="Namoz vaqtlari yuklanmoqda…" /></>;
  if (!P.t) return <><CityChips /><ErrorBox /></>;
  const [nk, left] = prNext(P.t), nn = PRN.find((x) => x[0] === nk);
  return (
    <>
      <CityChips />
      <div className="wxhero pr"><div className="wxic">{nn[1]}</div><div className="grow"><small>{P.name} · keyingi namoz</small><b style={{ fontSize: 40 }}>{nn[2]} {P.t[nk]}</b>
        <span>{Math.floor(left / 60) ? Math.floor(left / 60) + " soat " : ""}{left % 60} daqiqadan keyin{P.hijri ? " · " + P.hijri : ""}</span></div></div>
      <div className="list" style={{ marginTop: 12 }}>{PRN.map(([k, ic, n]) => <div key={k} className={`li ${k === nk ? "cur" : ""}`}><span className="wxdi">{ic}</span><div className="grow"><b>{n}</b></div><b className="cvr">{P.t[k]}</b></div>)}</div>
      <p className="note">Vaqtlar astronomik hisob bo'yicha (Hanafiy mazhabi, taxminiy). Aniq vaqtni mahalla masjidingizdan bilib oling.</p>
    </>
  );
}

export function News() {
  const news = useNews();
  return <><NewsList news={news} max={30} /><p className="note">Sarlavhalar Kun.uz saytidan va bili e'lonlaridan, har 5 daqiqada yangilanadi.</p></>;
}

export function DailyHub() {
  const S = useS();
  const W = useWeather(S.city), R = useFetch("rates", 1800000), P = useFetch("prayer?c=" + S.city, 1800000);
  const news = useNews();
  const nx = P && P.t ? prNext(P.t) : null, nn = nx && PRN.find((x) => x[0] === nx[0]);
  return (
    <>
      <Hero g={["#0a8f6a", "#36d1a0"]} label="Kundalik" title="Kundalik xizmatlar" desc="Ob-havo, valyuta, namoz vaqtlari va yangiliklar — hammasi bir joyda" ic="weather" />
      <div className="ddgrid">
        <button className="ddc" onClick={() => go("weather")} style={{ "--g1": "#1a6fd6", "--g2": "#5cc8ff" }}><small>🌤 Ob-havo · {(W && W.name) || ""}</small>{W && W.cur ? <><b>{W.cur.ic} {Math.round(W.cur.t)}°</b><span>{W.cur.tx}</span></> : <><b>…</b><span>yuklanmoqda</span></>}</button>
        <button className="ddc" onClick={() => go("prayer")} style={{ "--g1": "#0a5f4a", "--g2": "#25b384" }}><small>🕌 Keyingi namoz</small>{nn ? <><b>{nn[2]}</b><span>{P.t[nx[0]]} · {Math.floor(nx[1] / 60) ? Math.floor(nx[1] / 60) + " soat " : ""}{nx[1] % 60} daq.</span></> : <><b>…</b><span>yuklanmoqda</span></>}</button>
        <button className="ddc wide" onClick={() => go("currency")} style={{ "--g1": "#5a3a00", "--g2": "#e0a12e" }}><small>💱 Valyuta (Markaziy bank)</small>
          <div className="ddr">{R && R.list ? R.list.slice(0, 3).map((x) => <span key={x.c}>{x.f} {x.c} <b>{x.r.toLocaleString("ru-RU", { maximumFractionDigits: 2 })}</b></span>) : <span>yuklanmoqda…</span>}</div></button>
      </div>
      <h2>So'nggi yangiliklar<button className="chip" onClick={() => go("news")} style={{ marginLeft: "auto", minHeight: 32, padding: "4px 12px" }}>Hammasi →</button></h2>
      <NewsList news={news} max={4} />
      <div className="grid" style={{ marginTop: 14 }}>{["weather", "currency", "prayer", "news"].map((id) => ALL_SECTIONS().find((s) => s.id === id)).filter(Boolean).map((s) => <Tile key={s.id} s={s} wide={0} />)}</div>
    </>
  );
}
