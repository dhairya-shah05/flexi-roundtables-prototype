import { useContext, useMemo, useState } from "react";
import { A, CAT } from "../data";
import { Ctx } from "../hooks";
import Dialog from "../components/Dialog";

const WIRE = [0, 2, 5, 7, 9];

const Art = ({ a, onOpen }) => {
  const { sa } = useContext(Ctx);
  return <article className="ar" tabIndex={0} role="button" onClick={() => onOpen(a.i)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(a.i) } }}>
    <div className="th" style={{ "--h": a.hu }}>Sample image</div>
    <p className="mono mu" style={{ marginTop: 8 }}><span style={{ color: "var(--pt)" }}>{CAT[a.c]}</span> · {a.dt}{sa.includes(a.i) && " · Saved"}</p>
    <h3>{a.h}</h3><p className="s">{a.s}</p><p className="mono mu" style={{ marginTop: 6 }}>{a.au} · {a.r} min · Sample</p>
  </article>;
};

const Reader = ({ i }) => {
  const a = A[i], { sa, ta } = useContext(Ctx), [p, setP] = useState(0);
  return <><div className="pg" style={{ width: p + "%" }} />
    <div className="rd" style={{ maxHeight: "72vh", overflow: "auto" }} onScroll={e => { const t = e.target; setP(Math.round(t.scrollTop / ((t.scrollHeight - t.clientHeight) || 1) * 100)) }}>
      <p className="mono br">{CAT[a.c]} · Sample</p><h2>{a.h}</h2><p className="mono mu">{a.au} · {a.dt} · {a.r} min read</p>
      <div className="th" style={{ "--h": a.hu }}>Sample image</div>
      <blockquote>{a.s}</blockquote>
      <p style={{ marginTop: 16 }}><button className="ch" aria-pressed={sa.includes(i)} onClick={() => ta(i)}>{sa.includes(i) ? "Saved" : "Save for later"}</button></p>
    </div></>;
};

export default function News() {
  const { sa, toast } = useContext(Ctx);
  const [c, setC] = useState("All"), [q, setQ] = useState(""), [n, setN] = useState(6), [led, setLed] = useState(false), [only, setOnly] = useState(false), [open, setOpen] = useState(null), [em, setEm] = useState(""), [err, setErr] = useState("");
  const f = useMemo(() => A.filter(a => (c === "All" || a.c === c) && (a.h + a.s).toLowerCase().includes(q.toLowerCase()) && (!only || sa.includes(a.i))), [c, q, only, sa]);
  const sub = e => { e.preventDefault(); if (/^\S+@\S+\.\S+$/.test(em)) { toast("Subscribed (demo only)"); setEm(""); setErr("") } else setErr("Enter a valid email address.") };
  const l = f[0], rest = f.slice(4, 4 + n);
  return <div className="w">
    <div className="mast"><h1>News and ideas</h1><p className="mu" style={{ marginTop: 8 }}>Updates from the community. Today is {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></div>
    <div className="ctl">
      {[["All", "All"], ...Object.entries(CAT)].map(([k, t]) => <button key={k} className="ch" aria-pressed={c === k} onClick={() => { setC(k); setN(6) }}>{t}</button>)}
      <button className="ch" aria-pressed={only} onClick={() => setOnly(!only)}>Saved ({sa.length})</button>
      <input type="search" placeholder="Search news" aria-label="Search news" value={q} onChange={e => setQ(e.target.value)} style={{ marginLeft: "auto" }} />
    </div>
    {!l ? <p className="empty">No stories match.</p> : <div className="fr">
      <div className="lead">
        <article className="ar" tabIndex={0} role="button" onClick={() => setOpen(l.i)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(l.i) } }}>
          <div className="th" style={{ "--h": l.hu }}>Sample image</div>
          <p className="mono mu" style={{ marginTop: 10 }}><span style={{ color: "var(--pt)" }}>{CAT[l.c]}</span> · {l.dt}</p><h3>{l.h}</h3><p className="s">{l.s}</p></article>
        <div className="sec">{f.slice(1, 4).map(a => <Art key={a.i} a={a} onOpen={setOpen} />)}</div>
      </div>
      <aside><h3>Most read</h3>
        <ol className="wire">{WIRE.map(i => <li key={i}><button className="lk" onClick={() => setOpen(i)}>{A[i].h}</button></li>)}</ol>
        <form className="cls" onSubmit={sub} noValidate><p><b>Weekly digest</b></p>
          <p style={{ marginTop: 6 }}>90K+ subscribers get our weekly high-signal CXO digest. No noise.</p>
          <input type="email" placeholder="Email address" aria-label="Email address" value={em} onChange={e => setEm(e.target.value)} />
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn p" type="submit">Subscribe</button></form>
      </aside>
    </div>}
    <div className="ctl"><h2 style={{ marginRight: "auto" }}>More stories</h2><button className="ch" aria-pressed={led} onClick={() => setLed(!led)}>Ledger view</button></div>
    <div className={"al" + (led ? " led" : "")}>{rest.map(a => <Art key={a.i} a={a} onOpen={setOpen} />)}</div>
    {4 + n < f.length && <p style={{ textAlign: "center", marginTop: 28 }}><button className="btn" onClick={() => setN(n + 6)}>Turn the page</button></p>}
    <div style={{ height: 40 }} />
    <Dialog open={open != null} onClose={() => setOpen(null)}>{open != null && <Reader i={open} />}</Dialog>
  </div>;
}
