const SEC=[["Sample / placeholder",["All Community leaders and their feedback quotes are fictional.","Sample video testimonials, video placeholders and the featured video.","All news articles, images and author names; logo coasters are monograms."]],
["Real, from the live site",["The six client testimonials (wording as published), the brand names, stats, event names and the Walk & Talk guest list."]],
["Design decisions",["Flexi’s product is a round table, so the UI borrows from it: coasters, place cards and a table view.","One system across pages; only the background mood changes per section."]],
["Assumptions",["Request Invite and Partner With Us use the existing Google Form."]],
["Suggestions",["CMS-driven content, real video hosting, consent-based member profiles, event calendar with RSVP, newsletter integration, analytics."]]];
export default function Notes(){
  return <div className="w nt" style={{maxWidth:760}}><section><p className="mono br">House rules</p><h1>Prototype <em>notes</em></h1>
    {SEC.map(([t,l])=><div key={t}><h3>{t}</h3><ul>{l.map(x=><li key={x}>{x}</li>)}</ul></div>)}</section></div>;
}
