import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import { api } from "./lib/api.js";
import { mergeServer, refresh, session } from "./lib/store.js";

// Taklif havolasi: ?ref=KOD — kirgandan keyin do'stga ball beriladi
try {
  const ref = new URLSearchParams(location.search).get("ref");
  if (ref) { localStorage.setItem("bili_ref", ref.slice(0, 12)); history.replaceState(null, "", location.pathname + location.hash); }
} catch (e) { /* yo'q */ }

// Server sozlamalari va kirgan foydalanuvchi
api.get("config").then((c) => {
  session.googleClientId = c.googleClientId || "";
  if (c.loggedIn && c.user) { session.user = c.user; mergeServer(c.state, c.pending); }
}).catch(() => { /* server yo'q: oflayn rejim */ }).finally(() => { session.ready = true; refresh(); });

// Oflayn ishlash va "o'rnatish" uchun service worker
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
