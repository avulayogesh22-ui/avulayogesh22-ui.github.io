import {repo} from "./repos";import {projects} from "./projects";import {code} from "./code";import {ProjectArt,Simulation} from "./Portfolio";export default function ProjectPage({id}:{id:string}){const p=projects.find(p=>p.id===id)!; return <main className="case-page">
  <header className="case-header"><a className="logo" aria-label="Avula Yogesh portfolio" href="/">AY<span>.</span></a><a className="case-back" href="/#projects">All projects</a><a className="outline" href="/resume/">Résumé</a></header>
  <section className="case-hero"><div><span className="eyebrow">{p.category} · {p.status}</span><h1>{p.title}<span>.</span></h1><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a className="primary" href="/#contact">Discuss this project</a> <a className="outline" target="_blank" rel="noopener noreferrer" href={repo(p.id)}>View on GitHub ↗</a></div><figure><ProjectArt project={p}/><figcaption>3D concept illustration · not a photograph of the prototype</figcaption></figure></section>
  <section className="case-content"><div><span className="eyebrow">SYSTEM DESIGN</span><h2>Working principle</h2><ol className="working">{p.steps.map(s=><li key={s}>{s}</li>)}</ol><p className="note">{p.note}</p></div><div><span className="eyebrow">NEXT ITERATION</span><h2>Engineering improvements</h2><p>{p.upgrade}</p><p className="note">Planned work.</p></div></section>
  {p.image&&<section id="photos" className="case-evidence"><h2>Prototype photography</h2><div className="detail-images">{[p.image,...(p.images||[])].map((src,i)=><a key={src} href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={p.title+" prototype view "+(i+1)} loading="lazy"/></a>)}</div></section>}
  <section id="programming-logic" className="case-evidence firmware">
    <h2>Programming logic</h2>
    <span className="eyebrow">C11 · Yogesh</span>
    <pre tabIndex={0} aria-label={p.title+" C source"}><code>{code[id]}</code></pre>
    <a download className="primary" href={"/firmware/"+id+".c"}>Download {id}.c</a>{" "}
    <a download className="outline" href="/firmware/portfolio-firmware.zip">All eight examples (ZIP)</a>
    <details><summary>{id==="humanoid"?"Compile and run tests":"Compile and run with sample inputs"}</summary>
    {id==="humanoid"?<pre tabIndex={0}>gcc -std=c11 -DTEST {id}.c -o check &amp;&amp; ./check</pre>:<>
    <p>Run this simulation on a computer with GCC. Enter the values in prompt order.</p>
    <pre tabIndex={0}>gcc -std=c11 -Wall -Wextra {id}.c -o {id}{"\n"}./{id}</pre>
    <h3>Sample input and expected output</h3><pre tabIndex={0}>{examples[id].join("\n")}</pre></>}
    </details>
  </section>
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
