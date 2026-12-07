import { useCallback, useEffect, useState } from "react";
import { Ctx, useHash, useStore } from "./hooks";
import { F } from "./data";
import Home from "./pages/Home";
import Community from "./pages/Community";
import Clients from "./pages/Clients";
import News from "./pages/News";
import Notes from "./pages/Notes";

const V = { home: ["m-night", Home, "Home"], community: ["m-night", Community, "Community"], "client-stories": ["m-cream", Clients, "Client Stories"], news: ["m-news", News, "News"], notes: ["m-news", Notes, "Prototype notes"] };
const NAV = [["community", "Community"], ["client-stories", "Client Stories"], ["news", "News"]];
const NEXT = { auto: "dark", dark: "light", light: "auto" };

export default function App() {
  const h = useHash(), k = V[h] ? h : "home", [mood, Page, title] = V[k];
  const [theme, setTheme] = useStore("theme", "auto");
  const [sl, setSl] = useStore("savedLeaders", []), [sa, setSa] = useStore("savedArticles", []);
  const [ribbon, setRibbon] = useState(true), [msg, setMsg] = useState("");
  const toast = useCallback(m => { setMsg(m); setTimeout(() => setMsg(""), 2200) }, []);
  const flip = set => i => set(a => a.includes(i) ? a.filter(x => x !== i) : [...a, i]);

  useEffect(() => { document.body.className = mood; document.title = title + " — Flexi Roundtables (prototype)" }, [mood, title]);
  useEffect(() => { const r = document.documentElement; theme === "auto" ? r.removeAttribute("data-theme") : r.setAttribute("data-theme", theme) }, [theme]);

  return <Ctx.Provider value={{ toast, sl, sa, tl: flip(setSl), ta: flip(setSa) }}>
    {ribbon && <div className="rb"><span>Interview prototype. Sample and placeholder content is marked.</span><button aria-label="Dismiss notice" onClick={() => setRibbon(false)}>×</button></div>}
    <header><div className="hd">
      <a className="logo" href="#home"><i />FLEXI ROUNDTABLES</a>
      <nav aria-label="Main">{NAV.map(([id, t]) => <a key={id} href={"#" + id} aria-current={k === id ? "page" : undefined}>{t}</a>)}</nav>
      <button className="ch" onClick={() => setTheme(NEXT[theme])} aria-label="Change theme">Theme: {theme}</button>
      <a className="btn p" href={F} target="_blank" rel="noopener">Request Invite</a>
    </div></header>

    <main><Page key={k} /></main>

    <footer><div className="w">
      <div className="logo" style={{ marginBottom: 14 }}><i />FLEXI ROUNDTABLES</div>
      <p style={{ font: "italic 1.5rem var(--ser)" }}>Community is trust architecture.</p>
      <div className="fl"><a href="#community">Community</a><a href="#client-stories">Client Stories</a><a href="#news">News</a><a href="#notes">Prototype notes</a><a href={F} target="_blank" rel="noopener">Partner With Us</a></div>
      <p className="mono mu" style={{ marginTop: 24 }}>© 2026 Flexi Roundtables · Prototype, sample content</p>
    </div></footer>
    
    <div id="toast" role="status" className={msg ? "on" : ""}>{msg}</div>
  </Ctx.Provider>;
}
