import {repo} from "./repos";import {projects} from "./projects";import {code} from "./code";import {ProjectArt,Simulation} from "./Portfolio";export default function ProjectPage({id}:{id:string}){const p=projects.find(p=>p.id===id)!; return <main className="case-page">
  <header className="case-header"><a className="logo" aria-label="Avula Yogesh portfolio" href="/">AY<span>.</span></a><a className="case-back" href="/#projects">All projects</a><a className="outline" href="/resume/">Résumé</a></header>
  <section className="case-hero"><div><span className="eyebrow">{p.category} · {p.status}</span><h1>{p.title}<span>.</span></h1><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a className="primary" href="/#contact">Discuss this project</a> <a className="outline" target="_blank" rel="noopener noreferrer" href={repo(p.id)}>View on GitHub ↗</a></div><figure><ProjectArt project={p}/><figcaption>3D concept illustration · not a photograph of the prototype</figcaption></figure></section>
  <section className="case-content"><div><span className="eyebrow">SYSTEM DESIGN</span><h2>Working principle</h2><ol className="working">{p.steps.map(s=><li key={s}>{s}</li>)}</ol><p className="note">{p.note}</p></div><div><span className="eyebrow">NEXT ITERATION</span><h2>Engineering improvements</h2><p>{p.upgrade}</p><p className="note">Planned work.</p></div></section>
  {id==="humanoid" ? <details className="case-evidence firmware"><summary>View Embedded C and download tests</summary><span className="eyebrow">Embedded C · C11</span><h2>Control logic</h2><p>This C11 example runs on a computer. Board drivers and physical tests are separate.</p><p>Run the included tests with GCC.</p><pre tabIndex={0}><code>{code[p.id]}</code></pre><a download className="primary" href={"/firmware/"+p.id+".c"}>Download {p.id}.c with tests</a><pre>gcc -std=c11 -DTEST {p.id}.c -o check &amp;&amp; ./check</pre><a download className="outline" href="/firmware/portfolio-firmware.zip">All eight examples (ZIP)</a></details> : <details className="case-evidence firmware">
  <summary>View and download C program</summary>
  <span className="eyebrow">C11 · Yogesh</span><h2>Control logic</h2>
  <p>Run this interactive simulation on a computer with GCC. It uses typed inputs in place of physical sensors. The interactive demo below, where available, runs separately.</p>
  <pre tabIndex={0}><code>{code[id]}</code></pre>
  <a download className="primary" href={"/firmware/"+id+".c"}>Download {id}.c</a>
  <h3>Compile and run</h3><pre tabIndex={0}>gcc -std=c11 -Wall -Wextra {id}.c -o {id}{"\n"}./{id}</pre>
  <h3>Sample input and expected output</h3><pre tabIndex={0}>{examples[id].join("\n")}</pre>
  <a download className="outline" href="/firmware/portfolio-firmware.zip">All eight examples (ZIP)</a></details>}
  {p.image&&<section id="photos" className="case-evidence"><h2>Prototype photography</h2><div className="detail-images">{[p.image,...(p.images||[])].map((src,i)=><a key={src} href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={p.title+" prototype view "+(i+1)} loading="lazy"/></a>)}</div></section>}
  {p.logic&&<section className="case-evidence"><h2>Programming logic</h2><p>Original LeapCodex block program.</p><img className="logic-image" src={p.logic} alt={p.title+" visual programming blocks"} loading="lazy"/></section>}
  {p.demo&&<section className="case-evidence"><h2>Interactive simulation</h2><Simulation type={p.demo}/></section>}
  <div className="case-footer"><a className="primary" href="/#projects">Explore all projects</a><a className="outline" href="/#contact">Contact Yogesh</a></div>
 </main>;
}


const examples:Record<string,string[]>={
  "robot": [
    "30 1 1 → Moving Forward",
    "15 1 1 → Robot Stopped",
    "81 0 1 → Robot Stopped",
    "40 1 0 → Turning Left",
    "40 0 1 → Turning Right",
    "-1 1 1 → Invalid Sensor Input"
  ],
  "home": [
    "350 5 1 0 → Light: ON",
    "800 20 0 3 → Light: ON",
    "1024 20 0 0 → Invalid Input"
  ],
  "solar": [
    "1 500 100 → Towards East",
    "1 100 500 → Towards West",
    "1 140 100 → Maintaining",
    "1 1024 20 → Invalid Sensor"
  ],
  "esp": [
    "1 1 1 1 ON 10 → Status: ON",
    "0 1 1 1 ON 10 → Disconnected",
    "1 0 1 1 ON 10 → Unauthorized",
    "1 1 1 1 ON 5001 → Expired"
  ],
  "aquarium": [
    "1 10 20 1 15 → NORMAL",
    "1 10 20 1 9 → LOW",
    "1 10 20 1 21 → HIGH",
    "1 10 20 0 15 → Fault"
  ],
  "parking": [
    "2 2 1 5 1 3 → Available Slots: 1",
    "2 0 1 5 3 → Parking Full",
    "2 1 1 5 0 → Gate Closure Withheld"
  ],
  "light": [
    "1 39 0 0 → Light: ON",
    "1 51 0 0 → Light: OFF",
    "1 70 1 1 → Light: ON",
    "1 101 0 0 → Invalid Input"
  ]
};
