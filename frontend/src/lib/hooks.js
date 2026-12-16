import { useEffect, useReducer } from "react";
import { cachedGet } from "./api.js";

/** Serverdan ma'lumot: kesh bilan, kelganda komponent qayta chiziladi. */
export function useFetch(path, ttl = 300000) {
  const [, tick] = useReducer((x) => x + 1, 0);
  const data = path ? cachedGet(path, ttl, tick) : null;
  useEffect(() => { /* path o'zgarsa qayta so'raydi */ }, [path]);
  return data;
}

export function useTick(ms) {
  const [, tick] = useReducer((x) => x + 1, 0);
  useEffect(() => { const t = setInterval(tick, ms); return () => clearInterval(t); }, [ms]);
}
