import { useContext, useEffect, useMemo, useState } from "react";
import { L, D, EV } from "../data";
import { Ctx } from "../hooks";
import { Av, ini, hue, pad } from "../components/ui";
import Dialog from "../components/Dialog";

const SEEN = [["Brian Fox", "Co-Founder & CTO", "Sonatype"], ["Praveen Parihar", "CISO", "Razorpay"], ["Srivatsan Mohan", "CTO", "Xoxoday"], ["Puneet Asthana", "ED & CTO", "Shriram Wealth"], ["Avnish Sabharwal", "MD, Venture Ecosystem", "Accenture"], ["Sankhya Chattopadhyay", "Head of Technology India", "International Schools Partnership"]];

const Card = ({ x, onOpen }) => {
  const { sl } = useContext(Ctx);
  return <article className="pc" tabIndex={0} role="button" aria-label={"Open profile: " + x.n} onClick={() => onOpen(x.i)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(x.i) } }}>
    <div className="top mono"><span className="br">Seat {pad(x.i)}</span><span className="mu">{x.d}{sl.includes(x.i) && " · Saved"}</span></div>
    <div className="row"><Av n={x.n} i={x.i} /><div><h3>{x.n}</h3><p className="mono mu">{x.t} · {x.c}</p></div></div>
    <div className="fold"><p className="q">“{x.q}”</p><span className="badge">Sample feedback</span></div>
  </article>;
};

const Tbl = ({ l, d, onOpen }) => {
  const [t, setT] = useState(null), n = Math.min(l.length, 12), x = t != null ? L[t] : null;
  return <div className="tw">
    <svg viewBox="0 0 520 520" role="group" aria-label="Round table of leaders">
      <circle cx="260" cy="260" r="135" className="tb" />
      <text x="260" y="256" textAnchor="middle" className="tt">{d === "All" ? "All leaders" : d}</text>
      <text x="260" y="280" textAnchor="middle" className="ts2">{n} SEATS</text>
      {l.slice(0, n).map((p, k) => {
        const a = k / n * 6.2832 - 1.5708, cx = Math.round(260 + 196 * Math.cos(a)), cy = Math.round(260 + 196 * Math.sin(a));
        return <g key={p.i} className="st" tabIndex={0} role="button" aria-label={p.n + ", " + p.t} onMouseOver={() => setT(p.i)} onFocus={() => setT(p.i)} onClick={() => onOpen(p.i)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(p.i) } }}>
          <circle cx={cx} cy={cy} r="32" fill={`hsl(${hue(p.i)} 65% 36%)`} /><text x={cx} y={cy}>{ini(p.n)}</text></g>
      })}
    </svg>
    <div className="pc tip" aria-live="polite">{x ? <>
      <div className="top mono"><span className="br">Seat {pad(x.i)}</span></div><h3>{x.n}</h3><p className="mono mu">{x.t} · {x.c}</p>
      <div className="fold"><p className="q">“{x.q}”</p><span className="badge">Sample feedback</span></div></> : <p className="mono mu">Hover or focus a seat to unfold its place card.</p>}</div>
  </div>;
};

const Profile = ({ i, go }) => {
  const x = L[(i + L.length) % L.length], { sl, tl } = useContext(Ctx), on = sl.includes(x.i);
  useEffect(() => { const f = e => { if (e.key === "ArrowRight") go(x.i + 1); if (e.key === "ArrowLeft") go(x.i - 1) }; addEventListener("keydown", f); return () => removeEventListener("keydown", f) }, [x.i]);
  return <div className="pf"><Av n={x.n} i={x.i} s={88} />
    <p className="mono br" style={{ marginTop: 14 }}>Seat {pad(x.i)} · {x.d}</p><h2>{x.n}</h2><p className="mono mu">{x.t} · {x.c}</p>
    <blockquote>“{x.q}”</blockquote><span className="badge">Sample feedback</span>
    <p className="mono mu" style={{ marginTop: 18 }}>Appeared at (sample)</p>
    <div className="chips"><span>CXO Roundtable</span><span>{EV[x.i % 3]}</span></div>
    <div className="nv"><button onClick={() => go(x.i - 1)} aria-label="Previous leader">←</button>
      <button className="btn" aria-pressed={on} onClick={() => tl(x.i)}>{on ? "Saved to shortlist" : "Save to shortlist"}</button>
      <button onClick={() => go(x.i + 1)} aria-label="Next leader">→</button></div>
  </div>;
};

export default function Community() {
  const { sl } = useContext(Ctx);
  const [q, setQ] = useState(""), [d, setD] = useState("All"), [v, setV] = useState("dir"), [sort, setSort] = useState("seat"), [only, setOnly] = useState(false), [open, setOpen] = useState(null);
  const list = useMemo(() => {
    let l = L.filter(x => (d === "All" || x.d === d) && (x.n + x.c + x.t).toLowerCase().includes(q.toLowerCase()) && (!only || sl.includes(x.i)));
    if (sort === "az") l = [...l].sort((a, b) => a.n.localeCompare(b.n));
    if (sort === "co") l = [...l].sort((a, b) => a.c.localeCompare(b.c));
    return l;
  }, [q, d, sort, only, sl]);
  return <div className="w">
    <section style={{ paddingBottom: 0 }}>
      <h1>The people around the table</h1>
      <p style={{ marginTop: 16, maxWidth: "36rem", color: "var(--mu)" }}>Founders, CTOs, CISOs and operators from across India’s BFSI, tech and product teams. The profiles below are samples for this prototype.</p>
      <div className="ctl">
        <input type="search" placeholder="Search name, company, title" aria-label="Search leaders" value={q} onChange={e => setQ(e.target.value)} />
        <button className="ch" aria-pressed={v === "dir"} onClick={() => setV("dir")}>Directory</button>
        <button className="ch" aria-pressed={v === "tbl"} onClick={() => setV("tbl")}>Table view</button>
        <button className="ch" aria-pressed={only} onClick={() => setOnly(!only)}>Shortlist ({sl.length})</button>
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}><option value="seat">Seat order</option><option value="az">A to Z</option><option value="co">Company</option></select>
      </div>
      <div className="ctl" style={{ marginTop: 0 }}>
        {["All", ...D].map(x => <button key={x} className="ch" aria-pressed={d === x} onClick={() => setD(x)}>{x}</button>)}
        <span className="mono mu" style={{ marginLeft: "auto" }}>{list.length} {list.length === 1 ? "seat filled" : "seats filled"}</span>
      </div>
    </section>
    <section style={{ paddingTop: 16 }}>
      {!list.length ? <p className="empty">{only ? "Nobody on your shortlist yet." : "No one at this table yet."}</p>
        : v === "dir" ? <div className="g4">{list.map(x => <Card key={x.i} x={x} onOpen={setOpen} />)}</div> : <Tbl l={list} d={d} onOpen={setOpen} />}
    </section>
    <section style={{ paddingTop: 0 }}><p className="mono br" style={{ marginBottom: 14 }}>Seen in our rooms · public attendees</p>
      <div className="seen">{SEEN.map(([n, t, c]) => <span key={n}><h3>{n}</h3><p className="mono mu">{t} · {c}</p></span>)}</div></section>
    <Dialog open={open != null} onClose={() => setOpen(null)}>{open != null && <Profile i={open} go={setOpen} />}</Dialog>
  </div>;
}
