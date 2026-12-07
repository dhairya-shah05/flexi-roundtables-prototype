import {F} from "../data";
import {hue,Coasters} from "../components/ui";

const STATS=[["400K+","LinkedIn community reach"],["90K+","Newsletter subscribers"],["10×","Month-on-month growth"],["90%+","Repeat CXO participation"]];
const EPS=[["Praveen Parihar","CISO, Razorpay"],["Srivatsan Mohan","CTO, Xoxoday"],["Puneet Asthana","ED & CTO, Shriram Wealth"],["Sankhya Chattopadhyay","Head of Technology India, ISP"],["Avnish Sabharwal","MD Venture Ecosystem, Accenture"],["Prabhhita Kakar","Sr Manager HR, e2open"],["Induja Rajendran","Head of TA APAC, Coursera"]];
const GO=[["community","Community","who’s in the room"],["client-stories","Client stories","what partners say"],["news","News","updates and ideas"]];

const Table=()=><svg viewBox="0 0 520 520" role="img" aria-label="A round table with twelve seats, one empty seat marked Your seat">
  <circle cx="260" cy="260" r="140" className="tb"/><text x="260" y="262" textAnchor="middle" className="tt">12–15 CXOs</text>
  {[...Array(12)].map((_,k)=>{const a=k/12*6.2832-1.5708,x=Math.round(260+200*Math.cos(a)),y=Math.round(260+200*Math.sin(a));
    return k?<circle key={k} cx={x} cy={y} r="22" className="sc"/>:<g key={k}><circle cx={x} cy={y} r="24" className="me"/><text x={x} y={y-38} className="yt">this one’s yours</text></g>})}
</svg>;

export default function Home(){
  return <>
    <div className="w">
      <div className="hero"><div>
        <p className="mono br">Invite-only CXO community · India</p>
        <h1>Pull up a <em>chair.</em></h1>
        <p className="l">Where India’s top decision-makers actually connect. No decks. No pitches. Just conversations that become outcomes.</p>
        <a className="btn p" href={F} target="_blank" rel="noopener">Request Invite</a> <a className="btn" href="#community">Meet the community</a>
      </div><Table/></div>
      <section style={{paddingTop:20}}><p className="mu" style={{marginBottom:12}}>The community so far</p>
        <div className="lg">{STATS.map(([a,b])=><div key={a}><b>{a}</b><span className="mono mu">{b}</span></div>)}</div></section>
    </div>
    <div className="mq" aria-label="Brands we work with"><div className="tr"><Coasters/><Coasters/></div></div>
    <div className="w">
      <section><h2 style={{marginBottom:8}}>Where to start</h2>
        {GO.map(([id,a,b])=><a key={id} className="mn" href={"#"+id}><span>{a}</span><i/><em>{b}</em></a>)}</section>
      <section style={{paddingTop:0}}><h2>Walk &amp; <em>Talk</em></h2>
        <p className="mu" style={{margin:"8px 0 16px"}}>Unscripted 1:1 conversations with India’s CXOs.</p>
        <div className="rail">{EPS.map(([n,r],i)=><div className="ep" key={n}><span className="mono br">Episode 0{i+1}</span><div className="th" style={{"--h":hue(i)}}>Video placeholder</div><h3>{n}</h3><p className="mono mu">{r}</p></div>)}</div></section>
      <section style={{paddingTop:0}}><h2 style={{marginBottom:20}}>Two ways to the <em>table.</em></h2>
        <div className="two">
          <div className="pan"><p className="mono br" style={{margin:0}}>For CXOs &amp; leaders</p><h3>Join the community</h3><p>Curated roundtables, forums and an executive network built on trust.</p><a className="btn p" href={F} target="_blank" rel="noopener">Request Invite</a></div>
          <div className="pan"><p className="mono br" style={{margin:0}}>For brands &amp; partners</p><h3>Access decision-makers</h3><p>Get in the room with your ICP and let trust do the selling.</p><a className="btn" href={F} target="_blank" rel="noopener">Partner With Us</a></div>
        </div></section>
    </div>
  </>;
}
