import { createContext, useEffect, useState } from "react";
export const Ctx = createContext({});
export const useHash = () => {
  const g = () => location.hash.slice(1) || "home";
  const [h, s] = useState(g);
  useEffect(() => { const f = () => { s(g()); scrollTo(0, 0) }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f) }, []);
  return h;
};
export const useStore = (k, d) => {
  const [v, s] = useState(() => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } });
  useEffect(() => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } }, [k, v]);
  return [v, s];
};
