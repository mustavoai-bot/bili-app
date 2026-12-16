/* Ob-havo: avval bili serveridan, bo'lmasa to'g'ridan-to'g'ri Open-Meteo'dan (brauzerdan). */
import { useEffect, useReducer } from "react";
import { cachedGet } from "./api.js";

export const CITIES = {
  tsh: ["Toshkent", 41.311, 69.279], sam: ["Samarqand", 39.655, 66.976], bux: ["Buxoro", 39.767, 64.423],
  and: ["Andijon", 40.783, 72.344], far: ["Farg'ona", 40.389, 71.783], nam: ["Namangan", 40.998, 71.672],
  qar: ["Qarshi", 38.861, 65.789], ter: ["Termiz", 37.224, 67.278], jiz: ["Jizzax", 40.116, 67.842],
  gul: ["Guliston", 40.49, 68.785], nav: ["Navoiy", 40.084, 65.379], urg: ["Urganch", 41.55, 60.631],
  nuk: ["Nukus", 42.46, 59.603], tvl: ["Nurafshon", 41.04, 69.36],
};

function wx(code) {
  const T = [[[0], "☀️", "Ochiq osmon"], [[1, 2], "⛅", "Qisman bulutli"], [[3], "☁️", "Bulutli"], [[45, 48], "🌫", "Tuman"],
    [[51, 53, 55, 56, 57], "🌦", "Mayda yomg'ir"], [[61, 63, 65, 66, 67, 80, 81, 82], "🌧", "Yomg'ir"],
    [[71, 73, 75, 77, 85, 86], "❄️", "Qor"], [[95, 96, 99], "⛈", "Momaqaldiroq"]];
  for (const [c, ic, tx] of T) if (c.includes(code)) return [ic, tx];
  return ["☁️", "Bulutli"];
}

async function direct(c) {
  const [name, lat, lon] = CITIES[c] || CITIES.tsh;
  const q = new URLSearchParams({
    latitude: lat, longitude: lon, timezone: "Asia/Tashkent", forecast_days: 7,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code",
    hourly: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise",
  });
  const j = await fetch("https://api.open-meteo.com/v1/forecast?" + q).then((r) => r.json());
  const cur = j.current, [ic, tx] = wx(cur.weather_code), now = cur.time.slice(0, 13), h = j.hourly;
  let start = h.time.findIndex((t) => t.slice(0, 13) >= now); if (start < 0) start = 0;
  const hours = [];
  for (let i = start; i < Math.min(start + 24, h.time.length); i += 2) hours.push({ t: h.time[i].slice(11, 16), ic: wx(h.weather_code[i])[0], v: h.temperature_2m[i] });
  const d = j.daily;
  const days = d.time.map((t, i) => ({ d: t, ic: wx(d.weather_code[i])[0], tx: wx(d.weather_code[i])[1], mn: d.temperature_2m_min[i], mx: d.temperature_2m_max[i], pr: (d.precipitation_probability_max || [])[i], sr: d.sunrise[i].slice(11, 16) }));
  return { ok: true, city: c, name, cur: { ic, tx, t: cur.temperature_2m, f: cur.apparent_temperature, h: cur.relative_humidity_2m, w: cur.wind_speed_10m }, hours, days };
}

const mem = {};
export function useWeather(c) {
  const [, tick] = useReducer((x) => x + 1, 0);
  const srv = cachedGet("weather?c=" + c, 600000, tick);
  const m = mem[c];
  useEffect(() => {
    if (!srv || srv.cur || (m && (m.loading || Date.now() - m.at < 600000))) return;
    mem[c] = { loading: true, at: Date.now(), data: m && m.data };
    direct(c).then((data) => { mem[c] = { data, at: Date.now() }; }).catch(() => { mem[c] = { data: { _err: 1 }, at: Date.now() }; }).finally(tick);
  }, [c, srv && srv.cur ? 1 : srv ? 2 : 0]);
  if (srv && srv.cur) return srv;
  if (!srv) return null;
  return m && m.data ? m.data : null;
}
