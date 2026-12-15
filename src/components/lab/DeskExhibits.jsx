import { useState } from "react";

const poses = [
  ["contact",[-19,30,-34,58],[16,29,32,50],12],
  ["mid-stance",[-5,35,-7,64],[21,24,3,43],5],
  ["toe-off",[18,30,34,49],[-16,30,-34,57],-12],
  ["swing",[-20,22,-2,43],[7,34,10,64],-5],
];
export function ArchisMiniature() {
  const [wide,setWide]=useState(false);
  const w=wide?100:70;
  return <article className="desk-exhibit-card">
    <div className="desk-exhibit-kicker">01 / ARCHIS · ILLUSTRATIVE</div>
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
    <p aria-live="polite">{wide?"A proposed footprint changes the shared plan.":"The original plan remains a separate state."} Illustration, not a CAD solver.</p>
    <a href="/projects/archis/">Open revision case study ↗</a>
  </article>;
}
export function GaitMiniature() {
  const [step,setStep]=useState(0);
  const [name,left,right,arm]=poses[step];
  return <article className="desk-exhibit-card">
    <div className="desk-exhibit-kicker">02 / MOCAP STUDIO · ILLUSTRATIVE</div>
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
    <p>Illustrative poses, not measured gait data.</p>
    <a href="/profile.html#projects">Explore MoCap research ↗</a>
  </article>;
}
