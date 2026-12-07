import { BR } from "../data";
export const ini = n => n.split(" ").map(w => w[0]).slice(0, 2).join("");
export const hue = i => (i * 47 + 330) % 360;
export const pad = i => String(i + 1).padStart(2, "0");
export const Av = ({ n, i, s = 56 }) => <div className="av" style={{ "--h": hue(i), "--s": s + "px" }}>{ini(n)}</div>;
export const Coasters = () => BR.map(b => <div className="cw" key={b}><div className="co">{b.slice(0, 2)}</div><span>{b}</span></div>);
