import { useState } from "react";

const books = [
  ["IEEE ACCESS","2025","Smart grid intrusion detection","First author · published","https://doi.org/10.1109/ACCESS.2025.3590151","forest"],
  ["ECM:X","2025","Photovoltaic fault detection","Co-author · published","https://doi.org/10.1016/j.ecmx.2025.101293","clay"],
  ["THE DAFFODILS","2025","On Artificial Intelligence, Poetry, and Human Creativity","Published literary essay","#words","butter"],
  ["XX","2023","XX: Story from Foetus to Foeticide","Anthology · ISBN 978-93-5605-245-1","#words","pink"],
  ["IDCIoT","2027","Edge acoustic anomaly detection","Accepted · publication pending","/research.html#accepted","sage"],
];
const milestones = [
  ["2023","Published anthology","XX: Story from Foetus to Foeticide","#words"],
  ["2025","First-author IEEE Access paper","Smart-grid intrusion detection",books[0][4]],
  ["2025","Co-authored journal paper","Photovoltaic fault diagnosis",books[1][4]],
  ["SEP 2026","IDCIoT acceptance","Publication pending",books[4][4]],
  ["OCT 2026","Hacktoberfest Hack Day","Co-organized through INIT Club","#research"],
];
const poses = [
  ["contact",[-19,30,-34,58],[16,29,32,50],12],
  ["mid-stance",[-5,35,-7,64],[21,24,3,43],5],
  ["toe-off",[18,30,34,49],[-16,30,-34,57],-12],
  ["swing",[-20,22,-2,43],[7,34,10,64],-5],
];
function ArchisMiniature() {
  const [wide,setWide]=useState(false);
  const w=wide?100:70;
  return <article className="desk-exhibit-card">
    <div className="desk-exhibit-kicker">01 / ARCHIS · ILLUSTRATIVE</div>
    <h3>A space that can change.</h3>
    <div className="desk-exhibit-model">
      <svg viewBox="0 0 290 160" role="img" aria-label={wide?"Isometric plan with widened highlighted room":"Isometric plan with original highlighted room"}>
        <g transform="translate(127 22) matrix(1 .43 -1 .43 0 0)" stroke="#435643" strokeWidth="2" strokeLinejoin="round">
          <path d="M0 105 H125 V115 H0Z" fill="#8c9d80"/>
          <rect width="125" height="105" fill="#d7d8bd"/>
          <rect width={w} height="54" fill="#e0ad83" className="desk-mini-room"/>
          <rect x={w} width={125-w} height="54" fill="#a9b994" className="desk-mini-room"/>
          <rect y="54" width="63" height="51" fill="#f1e1bd"/>
          <rect x="63" y="54" width="62" height="51" fill="#c9ceac"/>
          <path d="M0 54 H125 M63 54 V105" fill="none" strokeWidth="3"/>
        </g>
        <path d="M22 67 V44 L127 0 L252 54 V76 M22 67 L127 22 L252 76" fill="none" stroke="#61765b" strokeWidth="2" strokeLinejoin="round"/>
        <text x="145" y="145" textAnchor="middle" fill="#435643" fontSize="10">shared state · alternate room footprint</text>
      </svg>
    </div>
    <div className="desk-exhibit-controls" role="group" aria-label="Illustrative design state">
      <button type="button" aria-pressed={!wide} onClick={()=>setWide(false)}>original</button>
      <button type="button" aria-pressed={wide} onClick={()=>setWide(true)}>widen room</button>
    </div>
    <p aria-live="polite">{wide?"A proposed footprint changes the shared plan.":"The original plan remains a separate state."} This simplified model is not a CAD solver.</p>
    <a href="/projects/archis/">Open revision case study ↗</a>
  </article>;
}
function GaitMiniature() {
  const [step,setStep]=useState(0);
  const [name,left,right,arm]=poses[step];
  return <article className="desk-exhibit-card">
    <div className="desk-exhibit-kicker">02 / MOCAP STUDIO · ILLUSTRATIVE</div>
    <h3>Movement, frame by frame.</h3>
    <div className="desk-exhibit-model">
      <svg viewBox="0 0 290 160" role="img" aria-label={"Illustrative skeleton at "+name}>
        <g stroke="#98a58c" strokeDasharray="4 5" fill="none"><path d="M25 145H265 M25 112H265 M25 79H265 M25 46H265 M72 22V145 M145 22V145 M218 22V145"/></g>
        <g transform="translate(145 77)" strokeLinecap="round" strokeLinejoin="round">
          <circle cy="-42" r="12" fill="#c6cfae" stroke="#435643" strokeWidth="2"/>
          <path d="M0 -30V0 M-12 -23H12" fill="none" stroke="#435643" strokeWidth="4"/>
          <path d={`M-12 -23 L${-15+arm} -8 L${-12+arm*1.5} 6 M12 -23 L${15-arm} -8 L${12-arm*1.5} 6`} fill="none" stroke="#a96950" strokeWidth="3"/>
          {[left,right].map((l,i)=><g key={i} stroke={i===0?"#4b7159":"#ac7459"} strokeWidth="4" fill="none"><path d={`M0 0 L${l[0]} ${l[1]} L${l[2]} ${l[3]} l10 0`}/><circle cx={l[0]} cy={l[1]} r="3.5" fill="#f7edd8" strokeWidth="2"/></g>)}
          <circle r="4" fill="#e2b47d" stroke="#435643" strokeWidth="2"/>
        </g>
      </svg>
    </div>
    <div className="desk-exhibit-controls" role="group" aria-label="Illustrative gait phase">{poses.map((p,i)=><button type="button" key={p[0]} aria-pressed={i===step} onClick={()=>setStep(i)}>{p[0]}</button>)}</div>
    <p>Four schematic poses. No patient data, measured angles or clinical claims are represented.</p>
    <a href="/profile.html#projects">Explore MoCap research ↗</a>
  </article>;
}
export default function DeskExhibits() {
  const [book,setBook]=useState(0);
  const [secret,setSecret]=useState(false);
  return <section className="lab-section desk-exhibits" id="exhibits" aria-labelledby="desk-exhibit-heading">
    <span className="lab-kicker">objects on the desk</span>
    <h2 className="lab-h2" id="desk-exhibit-heading">Small things, <span className="accent">big questions.</span></h2>
    <p className="desk-exhibit-intro">Open a model, test a tiny idea, or pull a publication from the shelf.</p>
    <div className="desk-exhibit-pair"><ArchisMiniature/><GaitMiniature/></div>
    <div className="desk-exhibit-library">
      <div className="desk-exhibit-kicker">03 / THE READING SHELF</div>
      <h3>Things that made it to print.</h3><small>And one accepted paper, clearly labelled.</small>
      <div className="desk-exhibit-shelf" role="group" aria-label="Select publication">
        {books.map((b,i)=><button type="button" key={b[0]} className={"desk-book desk-book-"+b[5]} aria-pressed={book===i} aria-label={b[2]} onClick={()=>setBook(i)}><span>{b[0]}</span><small>{b[1]}</small></button>)}
        <button type="button" className="desk-book desk-book-secret" aria-label="Open unlabelled notebook" aria-expanded={secret} onClick={()=>setSecret(v=>!v)}><span aria-hidden="true">✳</span><small>notes</small></button>
      </div>
      <div className="desk-book-detail"><div aria-live="polite"><div className="desk-exhibit-kicker">{books[book][3]}</div><h4>{books[book][2]}</h4></div><a href={books[book][4]}>Read / verify ↗</a></div>
      {secret&&<p className="desk-book-secret-note" role="status">You found the unlabelled notebook. Some ideas need a little more time before they become things.</p>}
    </div>
    <details className="desk-exhibit-timeline"><summary><span><small>04 / FIELD RECORD</small><strong>A few milestones.</strong></span><span aria-hidden="true">↗</span></summary><ol>{milestones.map(([date,title,note,href])=><li key={title}><span>{date}</span><div><a href={href}>{title} ↗</a><p>{note}</p></div></li>)}</ol></details>
  </section>;
}
