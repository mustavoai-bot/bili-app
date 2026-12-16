/* Fon osmoni, qor va konfetti (asl bili saytidan ko'chirilgan). */

export const NY_ON = (() => { const d = new Date(), m = d.getMonth(), dd = d.getDate(); return m === 11 || (m === 0 && dd <= 15); })();

export function confetti(on = true) {
  const c = document.getElementById("conf");
  if (!on || !c) return;
  const x = c.getContext("2d"), d = Math.min(devicePixelRatio || 1, 3);
  c.width = innerWidth * d; c.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
  const col = ["#ffc542", "#ff2d75", "#2f8cff", "#3ef0a0", "#ffffff", "#ff7a1f"];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, s: 4 + Math.random() * 6, c: col[Math.floor(Math.random() * col.length)] }));
  let n = 0;
  (function f() {
    x.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of P) { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
    if (++n < 110) requestAnimationFrame(f); else x.clearRect(0, 0, innerWidth, innerHeight);
  })();
}

export function makeSky(c) {
  const x = c.getContext("2d");
  let W, H, stars = [], blobs = [], shoots = [], raf = 0, on = false, mx = 0, my = 0, tx = 0, ty = 0;
  const t0 = performance.now();
  function size() {
    const d = Math.min(devicePixelRatio || 1, 3); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.round((W * H) / 2600) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random() ** 2 * 3 + 0.3, p: Math.random() * 6.28, s: 0.6 + Math.random() * 1.6 }));
    blobs = [["255,45,117", 0.55], ["90,60,255", 0.6], ["255,154,31", 0.4], ["0,180,255", 0.45]].map(([h, r], i) => ({ h, r, a: i * 1.7, sp: 0.00005 + i * 0.00002 }));
  }
  function frame(now) {
    const tt = now - t0; tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
    x.fillStyle = "#07060f"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "lighter";
    for (const b of blobs) { const cx = W * (0.5 + 0.38 * Math.cos(b.a + tt * b.sp)) - tx * 20, cy = H * (0.35 + 0.3 * Math.sin(b.a * 1.3 + tt * b.sp * 1.4)) - ty * 20, R = Math.max(W, H) * b.r; const g = x.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, `rgba(${b.h},.2)`); g.addColorStop(1, `rgba(${b.h},0)`); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    for (const s of stars) { const tw = 0.55 + 0.45 * Math.sin(s.p + tt * 0.0015 * s.s); const px = (s.x - tx * s.z * 8 + W) % W, py = (s.y - ty * s.z * 8 - tt * 0.004 * s.z + H * 10) % H; x.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * tw * (s.z / 3.3)})`; x.beginPath(); x.arc(px, py, s.z * 0.55, 0, 6.283); x.fill(); }
    if (on && Math.random() < 0.006 && shoots.length < 2) shoots.push({ x: Math.random() * W * 0.8 + W * 0.2, y: Math.random() * H * 0.4, v: 6 + Math.random() * 5, l: 0 });
    for (const s of shoots) { s.l++; s.x -= s.v; s.y += s.v * 0.45; const g = x.createLinearGradient(s.x, s.y, s.x + 90, s.y - 40); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.strokeStyle = g; x.lineWidth = 1.6; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x + 90, s.y - 40); x.stroke(); }
    shoots = shoots.filter((s) => s.l < 70); x.globalCompositeOperation = "source-over"; if (on) raf = requestAnimationFrame(frame);
  }
  const onResize = () => { size(); if (!on) frame(performance.now()); };
  const onMove = (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; };
  addEventListener("resize", onResize); addEventListener("pointermove", onMove, { passive: true });
  size();
  return {
    toggle(v) { on = v; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); else frame(performance.now()); },
    destroy() { cancelAnimationFrame(raf); removeEventListener("resize", onResize); removeEventListener("pointermove", onMove); },
  };
}

export function makeSnow(c) {
  let x, W, H, fl = [], raf = 0, on = false;
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); fl = Array.from({ length: Math.min(90, Math.round((W * H) / 9000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2.6, v: 0.3 + Math.random() * 0.9, s: Math.random() * 6.28 })); }
  function frame() { x.clearRect(0, 0, W, H); x.fillStyle = "rgba(255,255,255,.85)"; for (const f of fl) { f.y += f.v * (0.6 + f.r * 0.25); f.s += 0.012; f.x += Math.sin(f.s) * 0.4; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); } if (on) raf = requestAnimationFrame(frame); }
  addEventListener("resize", size); size();
  return {
    toggle(v) { on = !!v && NY_ON; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); else x.clearRect(0, 0, W, H); },
    destroy() { cancelAnimationFrame(raf); removeEventListener("resize", size); },
  };
}

/* Ovozda o'qish (retsept, hikoya, Mafia boshlovchisi) */
let VOICES = [];
function loadVoices() { try { VOICES = speechSynthesis.getVoices() || []; } catch (e) { /* yo'q */ } }
if (typeof window !== "undefined" && window.speechSynthesis) { loadVoices(); try { speechSynthesis.addEventListener("voiceschanged", loadVoices); } catch (e) { /* eski brauzer */ } }
export function speak(text, lang = "uz") {
  if (!window.speechSynthesis) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).slice(0, 4000));
  const pref = { uz: ["uz", "tr", "kk", "ru"], ru: ["ru"], en: ["en"] }[lang] || ["en"];
  if (!VOICES.length) loadVoices();
  for (const p of pref) {
    const c = VOICES.filter((v) => (v.lang || "").toLowerCase().replace("_", "-").startsWith(p));
    if (c.length) { u.voice = c.find((v) => /google|natural|neural|premium|enhanced/i.test(v.name)) || c[0]; u.lang = u.voice.lang; break; }
  }
  u.rate = 1.05;
  speechSynthesis.speak(u);
  return true;
}
export function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) { /* yo'q */ } }
