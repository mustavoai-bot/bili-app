import { useEffect, useState, useSyncExternalStore } from "react";
import { BRAND, I } from "../data.js";
import { ui } from "../lib/ui.js";

export const go = (r) => {
  if (location.hash.slice(1) === r) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = r;
  window.scrollTo(0, 0);
};

export function Icon({ id, c = "#fff", w = 1.75 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={{ color: c }} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: I[id] || I.documents }} />
  );
}

export const Star = () => (
  <svg className="star" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 2l12 34 36 2-28 22 10 36-30-20-30 20 10-36L2 38l36-2z" fill="#fff" opacity=".22" />
    <path d="M50 22l7 20 21 1-16 13 6 21-18-12-18 12 6-21-16-13 21-1z" fill="#fff" opacity=".25" />
  </svg>
);

export const Logo = ({ c }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l3 7.6 8 .6-6.2 5 2 7.8L12 17.5 5.2 22l2-7.8L1 9.2l8-.6z" fill={c} /><path d="M9 9.5l9-1-6 4z" fill="#0004" /></svg>
);

export function Mascot({ m = "wave", sz = 64 }) {
  return (
    <svg className={`mz ${m}`} viewBox="0 0 60 80" width={sz} height={Math.round((sz * 4) / 3)} aria-hidden="true">
      <defs><linearGradient id="mzg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="80"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3dcff" /></linearGradient></defs>
      <g className="mzb">
        <g stroke="url(#mzg)" strokeWidth="6.5" strokeLinecap="round" fill="none">
          <path className="mzbody" d="M30 26V54" /><path className="mzal" d="M30 34L18 46" /><path className="mzar" d="M30 34L42 22" />
          <path className="mzll" d="M30 54L21 74" /><path className="mzlr" d="M30 54L39 74" />
        </g>
        <circle className="mzh" cx="30" cy="14" r="10.5" fill="url(#mzg)" />
        <g className="mzf" fill="#2a1f55"><circle cx="26.3" cy="12.8" r="1.5" /><circle cx="33.7" cy="12.8" r="1.5" />
          <path className="mzm" d="M26.6 17.3q3.4 2.6 6.8 0" stroke="#2a1f55" strokeWidth="1.6" fill="none" strokeLinecap="round" /></g>
      </g>
    </svg>
  );
}

export function Tile({ s, cls = "", wide, onClick, children }) {
  const ink = s.ink || "#fff";
  const w = wide !== undefined ? wide : s.wide;
  return (
    <button className={`tile ${cls} ${w ? "wide" : ""}`} onClick={onClick || (() => go(s.id))}
      style={{ background: `linear-gradient(135deg,${s.g[0]},${s.g[1]})`, color: ink, "--sh": s.g[0] }}>
      <Star />
      <div className="art"><Icon id={s.ic || s.id} c={ink === "#fff" ? "#ffffffcc" : ink + "bb"} w={1.6} /></div>
      <div className="brand"><Logo c={ink} /><div>{BRAND}<em>{s.lab || s.n}</em></div></div>
      {s.isNew ? <span className="new">NEW</span> : null}
      {s.tag ? <span className="ptag">● {s.tag}</span> : null}
      <b>{s.n}</b><span className="d">{s.d}</span>
      {children}
    </button>
  );
}

export function Hero({ g, label, title, desc, ic }) {
  return (
    <div className="tile hero" style={{ background: `linear-gradient(135deg,${g[0]},${g[1]})`, color: "#fff", "--sh": g[0] }}>
      <Star /><div className="art"><Icon id={ic} c="#ffffffcc" w={1.4} /></div>
      <div className="brand"><Logo c="#fff" /><div>{BRAND}<em>{label}</em></div></div>
      <b>{title}</b><span className="d">{desc}</span>
    </div>
  );
}

export function Poster({ f, small }) {
  return (
    <div className="post" style={{ background: `linear-gradient(160deg,${f.c[0]},${f.c[1]})` }}>
      <svg viewBox="0 0 100 150" aria-hidden="true"><circle cx="78" cy="30" r="26" fill="#fff" opacity=".13" /><path d="M0 115 Q50 80 100 112 V150 H0z" fill="#000" opacity=".25" /><path d="M0 128 Q40 104 100 130 V150 H0z" fill="#000" opacity=".25" /></svg>
      <i>{f.r ? "★ " + f.r : "YANGI"}</i><u>#{f.code}</u>{small ? null : <span>{f.t}</span>}
    </div>
  );
}

export function BookCover({ b, w = 54 }) {
  return (
    <div className="bk" style={{ width: w, height: Math.round(w * 1.42), background: `linear-gradient(160deg,${b.c[0]},${b.c[1]})` }}>
      <span>{b.n}</span>
    </div>
  );
}

export const Empty = ({ children }) => <div className="empty"><Mascot m="wave" sz={54} /><div>{children}</div></div>;
export const Loading = ({ text = "Yuklanmoqda…" }) => <div className="mzload"><Mascot m="run" sz={46} /><span>{text}</span></div>;
export const ErrorBox = ({ text }) => <Empty>⚠️ {text || "Ma'lumotni olib bo'lmadi. Internetni tekshirib, qayta oching."}</Empty>;

export function Ring({ fr, col, children }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff1a" strokeWidth="10" />
        <circle cx="50" cy="50" r="42" fill="none" stroke={col} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(Math.min(1, fr) * 263.9).toFixed(1)} 263.9`} /></svg>
      <div><div>{children}</div></div>
    </div>
  );
}

export function useUi() {
  return useSyncExternalStore(ui.subscribe, () => ui.toastId + ":" + (ui.sheet ? 1 : 0) + ":" + (ui.overlay ? 1 : 0) + ":" + ui.sheetVer);
}

export function Sheet() {
  useUi();
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") ui.closeSheet(); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const on = !!ui.sheet;
  return (
    <>
      <div className={`veil ${on ? "on" : ""}`} onClick={() => ui.closeSheet()} />
      <div className={`sheet ${on ? "on" : ""}`} role="dialog" aria-modal="true">
        <div className="grab" />
        {ui.sheet}
      </div>
    </>
  );
}

export function Toast() {
  useUi();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ui.toastId) return;
    setOn(true);
    const tm = setTimeout(() => setOn(false), 2300);
    return () => clearTimeout(tm);
  }, [ui.toastId]);
  const good = /^(✅|🎉|🎁|\+|✓|★|🏅)/.test(ui.toastMsg);
  return <div className={`toast ${on ? "on" : ""}`} role="status">{good ? <Mascot m="jump" sz={22} /> : null}<span>{ui.toastMsg}</span></div>;
}
