import {useContext,useState} from "react";
import {T,SV,F} from "../data";
import {Ctx} from "../hooks";
import {Coasters} from "../components/ui";
import Dialog from "../components/Dialog";

const ALL=[T[0],SV[0],T[1],T[2],SV[1],T[3],T[4],T[5]].map(x=>({x,v:x[0].startsWith("Sample")}));
const STEPS=[["Arrival","A curated room of 12–15 CXOs."],["Provocation","A real scenario. No decks."],["Conversation","Everyone contributes."],["Follow-through","Relationships become outcomes."]];

export default function Clients(){
  const {toast}=useContext(Ctx),[f,setF]=useState("all"),[vid,setVid]=useState(null);
  const list=ALL.filter(a=>f==="all"||(f==="video")===a.v);
  return <div className="w">
    <section style={{paddingBottom:20}}><h1>Brands that chose relationships over reach</h1></section>
    <section style={{paddingTop:10}}><div className="wall"><Coasters/></div></section>
    <section style={{paddingTop:20}}>
      <button className="vf" aria-label="Play featured video placeholder" onClick={()=>setVid("Featured client story")}>
        <div className="seal">▶</div><span className="mono">Video placeholder · Featured client story</span><span className="mono">02:14</span></button>
    </section>
    <section style={{paddingTop:10}}>
      <p style={{marginBottom:12,color:"var(--mu)"}}>What clients say. The text quotes are public testimonials; the video cards are samples.</p>
      <div className="ctl" style={{marginTop:0,marginBottom:18}}>{[["all","All"],["text","Written"],["video","Video"]].map(([k,t])=><button key={k} className="ch" aria-pressed={f===k} onClick={()=>setF(k)}>{t}</button>)}</div>
      <div className="ts">{list.map(({x,v})=><article className="tc" key={x[0]}>
        <div className="hd2"><div className="co">{x[3]}</div><div><h3>{x[0]}</h3><p className="mono mu">{x[1]}{x[2]?" · "+x[2]:""}</p></div></div>
        {v?<><blockquote>Placeholder: a short line about the roundtable experience would appear here.</blockquote>
            <button className="btn" onClick={()=>setVid(x[0])}>▶ Watch (video placeholder)</button> <span className="badge">Sample</span></>
          :<><blockquote>{x[4]}</blockquote><span className="sig">{x[0].split(" ")[0]}</span>{" "}
            <button className="ch" onClick={()=>{navigator.clipboard?.writeText(x[4]);toast("Quote copied")}}>Copy quote</button></>}
      </article>)}</div>
    </section>
    <section><h2>How a roundtable runs</h2>
      <div className="cs" style={{marginTop:24}}>{STEPS.map(([a,b],i)=><div key={a}><span className="mono mu">Step {i+1}</span><b>{a}</b><p>{b}</p></div>)}</div></section>
    <section><div className="pan"><h2>Get in the room with your <em>ICP.</em></h2><p>Relationship-driven go-to-market for brands that want decision-makers at the table.</p><a className="btn p" href={F} target="_blank" rel="noopener">Partner With Us</a></div></section>
    <Dialog open={!!vid} onClose={()=>setVid(null)}><div className="vp"><p className="mono br">{vid}</p><div className="seal">▶</div><p className="mono mu">Video placeholder. Live video hosting is out of scope for this prototype.</p></div></Dialog>
  </div>;
}
