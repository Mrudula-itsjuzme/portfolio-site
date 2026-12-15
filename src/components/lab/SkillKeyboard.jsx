import { useState } from "react";
import { playClickSound } from "./sound";

// Original CSS keycaps; inspiration noted in README. Each skill has a concrete evidence path.
const keys = [
  { key: "CV", label: "Vision", title: "Computer vision & geometry", detail: "Camera calibration, synchronization, triangulation and evidence-aware gait measurements.", tools: "Python · OpenCV · MediaPipe", link: "/profile.html#projects", proof: "MoCap Studio / project overview", color: "sage" },
  { key: "ML", label: "Learning", title: "Machine learning & evaluation", detail: "Representation sensitivity, adversarial evaluation and sequence modelling, including measured limitations.", tools: "PyTorch · RDKit · Transformers", link: "https://github.com/Mrudula-itsjuzme/cyberbio", proof: "CyberBio / research repository", color: "pink" },
  { key: "IR", label: "Compilers", title: "Compiler engineering", detail: "Conservative LLVM middle-end transformations, correctness checks and reproducible performance campaigns.", tools: "C++ · LLVM 18 · FileCheck", link: "https://github.com/Mrudula-itsjuzme/forge-llvm", proof: "Forge / source and evidence", color: "butter" },
  { key: "3D", label: "Spatial", title: "Spatial software & design tools", detail: "Canonical geometry, linked 2D/3D, constraints and reviewable design revisions.", tools: "TypeScript · React · Three.js", link: "/projects/archis/", proof: "Archis / interactive case study", color: "paper" },
  { key: "DB", label: "Systems", title: "Full-stack systems", detail: "Transactional progression, verified captures, authentication and native mobile clients.", tools: "Express · PostgreSQL · Supabase · Capacitor", link: "https://github.com/Mrudula-itsjuzme/quests", proof: "Wild Realm / repository", color: "sage" },
  { key: "R", label: "Research", title: "Research & technical writing", detail: "First-author critical-infrastructure security research and co-authored photovoltaic fault diagnosis.", tools: "Experiment design · evaluation · reproducibility", link: "/research.html", proof: "Peer-reviewed research / DOI records", color: "pink" },
];

export default function SkillKeyboard({ soundEnabled }) {
  const [selected, setSelected] = useState(0);
  const item = keys[selected];
  return (
    <details className="skill-drawer" id="skills">
      <summary className="skill-drawer-summary">
        <span><small>FIELD NOTES / 06 CAPABILITIES</small><strong>What I work with</strong></span>
        <span className="skill-summary-hint">Press a key. Find the evidence. <span aria-hidden="true">↗</span></span>
      </summary>
      <div className="skill-drawer-body">
        <div className="skill-keyboard" role="group" aria-label="Select a skill">
          <div className="skill-keyboard-top"><span>MRUDULA / WORKSTATION</span><span aria-hidden="true">● ●</span></div>
          <div className="skill-keyboard-grid">
            {keys.map((k, i) => (
              <button key={k.key} type="button" className={"skill-key key-" + k.color}
                aria-pressed={selected === i} aria-label={k.title}
                onClick={() => { setSelected(i); playClickSound(soundEnabled); }}>
                <span className="skill-key-number">{String(i + 1).padStart(2, "0")}</span>
                <strong>{k.key}</strong><small>{k.label}</small>
              </button>
            ))}
          </div>
          <div className="skill-keyboard-bottom">A tool is only useful if you know what it does.</div>
        </div>
        <article className="skill-evidence" aria-live="polite" aria-atomic="true">
          <span className="skill-evidence-index">CAPABILITY / {String(selected + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <p className="skill-tools">{item.tools}</p>
          <a href={item.link}>{item.proof} ↗</a>
        </article>
      </div>
      <div className="skill-drawer-foot"><span>B.Tech · AI Engineering · Amrita Vishwa Vidyapeetham</span><a href="/work-with-me.html">Recruiter quick view ↗</a></div>
    </details>
  );
}
