"use client";
import {code} from "./code";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {repo} from "./repos";import credentials from "./credentials.json";
import Universe from "./Universe";
import {projects,skills,type Project} from "./projects";
const LINKEDIN="https://www.linkedin.com/in/avula-yogesh/";
const GITHUB="https://github.com/avulayogesh22-ui";
const filters=["All work","Robotics","IoT","Automation","Control systems"];
function Chip({variant="chip"}:{variant?:string}){return <div className={"chip-art "+variant} aria-hidden="true"><div className="chip-grid"/><div className="chip-core"><div className="chip-surface"><span>AY</span><small>EMBEDDED</small></div>{Array.from({length:16},(_,i)=><i key={i} style={{left:((i%8)*11.8+5)+"%",top:i<8?"-14%":"100%"}}/>)}</div><div className="chip-rings"/><div className="chip-rings ring2"/></div>}
export function ProjectArt({project}:{project:Project}){
 
 return <img className="project-artwork" loading="lazy" decoding="async" src={"/media/"+project.id+".webp"} alt={"3D concept illustration of "+project.title}/>;
}
export function Simulation({type}:{type:string}){
 const [distance,setDistance]=useState(35),[direction,setDirection]=useState("Center"),[light,setLight]=useState(30),[manual,setManual]=useState(false),[lamp,setLamp]=useState(true),[fan,setFan]=useState(false),[door,setDoor]=useState(false),[angle,setAngle]=useState(45),[slots,setSlots]=useState(2),[car,setCar]=useState(false);
 const [autoLamp,setAutoLamp]=useState(true); const lit=manual?lamp:type==="light"?autoLamp:light<45; const [stale,setStale]=useState(false); const moving=!stale&&distance>15&&distance<=80&&direction!=="Lost",command=!moving?"STOP":direction==="Center"?"FORWARD":"TURN "+direction.toUpperCase();
 return <div className="simulator"><div className="sim-header"><strong>Interactive system model</strong><span>Simulation, not live hardware</span></div>
 {type==="robot"?<><div className="robot-stage"><div className="stage-grid"/>{direction!=="Lost"&&<div className="target" style={{left:direction==="Left"?"28%":direction==="Right"?"72%":"50%",top:(15+(80-distance)*.28)+"%"}}><i/><span>TARGET</span></div>}<div className="beam" style={{opacity:direction==="Lost"?.1:.8,transform:"translateX(-50%) rotate("+(direction==="Left"?-17:direction==="Right"?17:0)+"deg)"}}/><div className="robot-model" style={{transform:"translateX(-50%) rotateX(25deg) rotateZ("+(moving?(direction==="Left"?-25:direction==="Right"?25:0):0)+"deg)"}}><div className="wheel w1"/><div className="wheel w2"/><div className="robot-deck"><div className="module"><i/><i/></div><div className="pcb"><span>MCU</span></div><div className="battery">POWER</div><span className={"robot-led "+(moving?"on":"")}/></div></div><div className="telemetry"><span>DISTANCE {direction==="Lost"?"—":distance+" CM"}</span><strong>{command}</strong></div></div><label>Target distance <b>{distance} cm</b><input type="range" min="5" max="100" value={distance} onChange={e=>setDistance(+e.target.value)}/></label><div className="sim-select">{["Left","Center","Right","Lost"].map(d=><button key={d} type="button" aria-pressed={direction===d} className={direction===d?"selected":""} onClick={()=>setDirection(d)}>{d}</button>)}<button aria-pressed={stale} className={stale?"selected":""} onClick={()=>setStale(!stale)}>{stale?"Restore sensor":"Test timeout"}</button></div><p className="note">{stale?"Reading is 250 ms old. Motors stopped.":"Tracking range 16–80 cm. Try 15, 16, 80 and 81 cm."}</p></>:
 type==="home"||type==="light"?<><div className={"house-stage "+(lit?"lit":"")}><div className="house roof"/><div className="house building"><div className="window"/><div className={"house-door "+(door?"open":"")}/><div className={"fan "+(fan?"spin":"")}>✣</div></div><span className="telemetry">LIGHT: {lit?"ON":"OFF"} · {manual?"MANUAL":"AUTO"}</span></div><label>Ambient brightness <b>{light}%</b><input type="range" min="0" max="100" value={light} onChange={e=>{const n=+e.target.value;setLight(n);if(n<40||n>50)setAutoLamp(n<40)}}/></label><div className="sim-select"><button type="button" onClick={()=>setManual(!manual)}>{manual?"Manual mode":"Automatic mode"}</button><button type="button" disabled={!manual} onClick={()=>setLamp(!lamp)}>Toggle light</button>{type==="home"&&<><button type="button" onClick={()=>setFan(!fan)}>Fan {fan?"on":"off"}</button><button type="button" onClick={()=>setDoor(!door)}>Door {door?"open":"closed"}</button></>}</div></>:
 type==="solar"?<><div className="solar-stage"><div className="solar-sun" style={{left:15+angle/180*70+"%",top:40-Math.sin(angle*Math.PI/180)*25+"%"}}/><div className="solar-pole"/><div className="solar-panel" style={{transform:"translateX(-50%) rotate("+(angle-90)+"deg) rotateX(23deg)"}}/><span className="telemetry">IDEAL ALIGNMENT · {angle}°</span></div><label>Sun position <b>{angle}°</b><input type="range" min="0" max="180" value={angle} onChange={e=>setAngle(+e.target.value)}/></label></>:
 <><div className="parking-stage"><div className="parking-slots">{[0,1,2].map(i=><div key={i} className={i<3-slots?"occupied":""}>{i<3-slots?"●":"P"}</div>)}</div><div className="gate-post"/><div className={"gate "+(car&&slots>0?"raised":"")}/><div className={"car "+(car?"approach":"")}>CAR</div><span className="telemetry">{slots} SLOTS FREE · {car&&slots>0?"OPEN":"CLOSED"}</span></div><label>Available spaces <b>{slots}</b><input type="range" min="0" max="3" value={slots} onChange={e=>setSlots(+e.target.value)}/></label><button type="button" onClick={()=>setCar(!car)}>{car?"Vehicle leaves sensor":"Detect vehicle"}</button></>}
 </div>
}
function ProjectDialog({project,close}:{project:Project;close:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const el=dialog.current;if(el&&!el.open)el.showModal();const prev=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=prev}},[]);
 const [tab,setTab]=useState("Overview");
 return <dialog className="project-dialog" ref={dialog} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}}><div className="dialog-inner"><div className="dialog-head"><span className="eyebrow">{project.category} / {project.status}</span><button className="close" onClick={close} aria-label="Close project details">×</button></div><h2>{project.title}<span>.</span></h2><p>{project.summary}</p><a className="outline case-link" href={"/projects/"+project.id+"/"}>Open full project page</a><div className="tabs">{["Overview","Programming logic",...(project.demo?["Simulation"]:[]),"Next iteration"].map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</div>
 {tab==="Overview"&&<><div className="detail-concept"><ProjectArt project={project}/><span>3D CONCEPT ILLUSTRATION · NOT A PROTOTYPE PHOTO</span></div>{project.image&&<div className="detail-images">{project.image?<img src={project.image} alt={project.title+" prototype"}/>:<Chip/>}{project.images?.map((src,i)=><img loading="lazy" src={src} key={src} alt={project.title+" prototype view "+(i+2)}/>)}</div>}<div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div><h3>Working principle</h3><ol className="working">{project.steps.map(s=><li key={s}>{s}</li>)}</ol><p className="note">{project.note}</p></>}
 {tab==="Programming logic"&&<div className="firmware"><pre tabIndex={0} aria-label={project.title+" C source"}><code>{code[project.id]}</code></pre><a className="primary" download href={"/firmware/"+project.id+".c"}>Download {project.id}.c</a></div>}
 {tab==="Simulation"&&project.demo&&<><Simulation type={project.demo}/><p className="note">{project.note}</p></>}
 {tab==="Next iteration"&&<><h3>Proposed technical improvements</h3><p>{project.upgrade}</p><p className="note">This is a planned upgrade, not a claim of completed development.</p></>}
 </div></dialog>
}
function Contact(){
const [submitted,setSubmitted]=useState(false);
const form="https://docs.google.com/forms/d/e/1FAIpQLSezRsE9CxnsODDYNpgJ9jJfLdhrzgzD1KYKGbe07ES906w4vQ/";
return <form onSubmit={()=>setSubmitted(true)} onInput={()=>setSubmitted(false)} action={form+"formResponse"} method="post" target="_blank" rel="noopener noreferrer" className="contact-form">
<div className="form-row"><label>Name<input name="entry.163911015" autoComplete="name" placeholder="Your name" required minLength={2} maxLength={100}/></label><label>Email<input type="email" autoComplete="email" name="entry.1474918744" placeholder="you@company.com" required maxLength={254}/></label></div>
<label>Contact Number (optional)<input type="tel" autoComplete="tel" name="entry.936406113" placeholder="Include country code, e.g. +91" maxLength={32}/></label>
<label>Subject<input name="entry.1395661731" placeholder="Opportunity or collaboration" required minLength={2} maxLength={140}/></label>
<label>Message<textarea name="entry.31698184" rows={4} placeholder="Tell me what you’re working on..." required minLength={10} maxLength={3000}/></label>
<p className="privacy">Your message goes to my private Google Form. Confirmation opens in a new tab.</p>
<button className="primary" type="submit">Send message ↗</button>
<div role="status" className="receipt">{submitted&&<>Check the Google Forms tab for “Your response has been recorded.” If it didn’t open, use the direct link below.</>}</div>
<a className="altlink" href={form+"viewform"} target="_blank" rel="noreferrer">Open the contact form directly ↗</a></form>
}
function Credentials(){
const [group,choose]=useState("Featured");
return <section id="credentials" className="section"><div className="section-heading"><div><span className="eyebrow">PROFESSIONAL DEVELOPMENT</span><h2>Credentials &amp; <em>training.</em></h2></div><p>My focus is embedded engineering, from analog sensors to AI on small computers.</p></div>
<div className="cert-tabs" role="group" aria-label="Filter credentials">{["Featured","All (10)","Embedded","AI & cloud","Analytics","Participation"].map(g=><button key={g} aria-pressed={g===group} className={g===group?"active":""} onClick={()=>choose(g)}>{g}</button>)}</div>
<div className="cert-grid" aria-live="polite">
  {credentials.map(([file,issuer,title,desc,link,category],i)=>
    (group==="Featured" ? i<3 : group==="All (10)" || category===group) &&
    <a className="cert-file" key={file} target="_blank" rel="noopener noreferrer" href={"/certificates/"+file+".pdf"}>
      <div className="cert-paper"><img loading="lazy" src={"/certificates/"+file+".webp"} alt={title+" certificate for Avula Yogesh"}/></div>
      <div className="cert-info"><small>{issuer}</small><h3>{title}</h3><p>{desc}</p><strong>{link}</strong></div>
    </a>)}
</div>
<div className="activity-list"><article><span>NSIC training</span><div>
  <h4>Embedded Systems &amp; IoT</h4><p>I started training in Arduino sensor interfacing, automation and industrial IoT.</p>
  <a href="/projects/robot/#programming-logic">Explore my robot’s programming logic ↗</a>
</div></article></div>
<a className="outline" href={LINKEDIN+"recent-activity/all/"} target="_blank" rel="noreferrer">Browse my LinkedIn posts ↗</a>
</section>}
export default function Portfolio(){
 const [slide,setSlide]=useState(0);const [filter,setFilter]=useState("All work"),[currentProject,setProject]=useState<Project|null>(null),[selectedSkill,setSelectedSkill]=useState(0),[menu,setMenu]=useState(false),[shareText,setShareText]=useState("Share portfolio"),[intro,setIntro]=useState(false);
 const drag=useRef<{x:number,y:number,t:number,id:number,active:boolean}|null>(null);
 const [mobile,setMobile]=useState(false);
 useEffect(()=>{
   const mq=matchMedia('(max-width:680px)');
   const sync=()=>setMobile(mq.matches);
   sync();mq.addEventListener('change',sync);
   return ()=>mq.removeEventListener('change',sync);
 },[]);
 const moveSlide=(delta:number)=>setSlide(n=>Math.max(0,Math.min(shown.length-1,n+delta)));
 function finishSwipe(e:React.PointerEvent<HTMLDivElement>){
   const g=drag.current;
   if(!g||g.id!==e.pointerId)return;
   drag.current=null;
   const el=e.currentTarget;
   el.classList.remove('dragging');
   el.style.removeProperty('--shift');
   el.style.removeProperty('--turn');
   if(!g.active||e.type!=='pointerup')return;
   const dx=e.clientX-g.x;
   if(Math.abs(dx)>el.clientWidth*.15||(Math.abs(dx)>22&&performance.now()-g.t<220))moveSlide(dx<0?1:-1);
 }
 const shown=projects.filter(p=>filter==="All work"||p.category===filter);const progress=useRef<HTMLDivElement>(null);
 useEffect(()=>{const update=()=>{if(progress.current)progress.current.style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+"%"};window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update)},[]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:0});document.querySelectorAll(".reveal").forEach(e=>observer.observe(e));return()=>observer.disconnect()},[]);
 useEffect(()=>{if(!intro)return;const t=setTimeout(()=>setIntro(false),3800);return()=>clearTimeout(t)},[intro]);
 async function share(){try{if(navigator.share){await navigator.share({title:"Avula Yogesh — Engineering Portfolio",url:location.origin});return;}await navigator.clipboard.writeText(location.origin);setShareText("Link copied");setTimeout(()=>setShareText("Share portfolio"),2500)}catch(e){if((e as Error).name!=="AbortError"){window.prompt("Copy portfolio link",location.origin+"/")}}}
 useEffect(()=>{function close(e:KeyboardEvent){if(e.key==="Escape"){setMenu(false);setIntro(false)}}document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[]);
 return <><a href="#projects" className="skip">Skip to projects</a><div className="scroll-progress" ref={progress}/><header className="header"><a className="logo" href="#home" aria-label="Avula Yogesh home">AY<span>.</span></a><nav id="main-nav" className={menu?"nav open":"nav"} aria-label="Main navigation">{[["About","about"],["Projects","projects"],["Skills","skills"],["Journey","journey"],["Credentials","credentials"],["Contact","contact"]].map(([name,id])=><a onClick={()=>setMenu(false)} href={"#"+id} key={id}>{name}</a>)}</nav><a className="nav-resume" href="/resume/">Résumé</a><button className="menu" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"×":"☰"}</button></header>
 <main id="home">
  <section className="hero"><div className="circuit-background"/><div className="hero-glow"/><div className="hero-content"><div className="eyebrow availability"><i/> AVAILABLE FOR EMBEDDED &amp; FIRMWARE ROLES</div><p className="hero-intro">Hello, I’m</p><h1>AVULA<br/>YOGESH<span>.</span></h1><p className="hero-role">Embedded Systems <span>|</span> Firmware <span>|</span> Robotics</p><p className="hero-copy">Turning code into motion, circuits into intelligence, and ideas into reality.</p></div>
  <div className="hero-profile">
  <div className="portrait-stage" onPointerMove={e=>{if(e.pointerType==="mouse"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform="perspective(1100px) rotateY("+((e.clientX-r.left)/r.width*12-6)+"deg) rotateX("+(5-(e.clientY-r.top)/r.height*10)+"deg)"}}} onPointerLeave={e=>e.currentTarget.style.transform=""}><div className="hero-chip"><Chip/></div><div className="portal-ring r-one"/><div className="portal-ring r-two"/><div className="portal-ring r-three"/><div className="portrait-frame"><img src="/media/hero.webp" srcSet="/media/hero-640.webp 640w, /media/hero.webp 1199w" sizes="(max-width:760px) 85vw, 38vw" alt="AI-assisted cinematic portrait of Avula Yogesh" fetchPriority="high"/><div className="portrait-mask"/><div className="portrait-accent"/><div className="corner tl"/><div className="corner tr"/><div className="corner bl"/><div className="corner br"/></div><div className="portrait-caption"><span>HARDWARE / FIRMWARE / IoT</span><small>AI-assisted portrait</small></div><div className="floating-coordinates"><span>HYDERABAD, IN</span><span>17° N / 78° E</span></div></div>
  <div className="hero-actions"><a className="primary" href="#projects">Explore my work</a><a className="outline" href="/resume/">View résumé</a></div><div className="hero-links"><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn<span aria-hidden="true">↗</span></a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub<span aria-hidden="true">↗</span></a><button onClick={share}>{shareText==="Share portfolio"?"Share profile":shareText}<span aria-hidden="true">↗</span></button></div>
  </div>
  <div className="hero-footer"><span>HARDWARE <i/> FIRMWARE <i/> HUMAN IMPACT</span><button onClick={()=>setIntro(true)}>Play cinematic intro</button><a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a></div></section>
  <section id="about" className="about light-section"><div className="about-inner reveal"><div className="about-photo avatar-art"><img src="/media/engineering-avatar.webp" srcSet="/media/avatar-640.webp 640w, /media/engineering-avatar.webp 1672w" sizes="(max-width:760px) 90vw, 40vw" alt="Stylized 3D engineering avatar inspired by Avula Yogesh" loading="lazy"/><div className="photo-caption">AVULA YOGESH / AI-ASSISTED 3D CHARACTER ART</div></div><div><div className="eyebrow dark-label">ABOUT ME</div><h2>Curiosity meets<br/><em>engineering.</em></h2><p>I’m an Electronics and Communication Engineering graduate passionate about bridging hardware and software. I build embedded systems, intelligent automation solutions, and robotics projects using Embedded C, microcontrollers, and sensor technologies.</p><p>Driven by curiosity and hands-on engineering, I aim to develop reliable firmware and connected devices that solve real-world challenges.</p><div className="about-facts"><div><strong>2025</strong><span>B.Tech ECE graduate</span></div><div><strong>{projects.length}</strong><span>Featured projects & designs</span></div><div><strong>Hyderabad</strong><span>Telangana, India</span></div></div><a className="dark-link" href="#journey">Explore my journey</a></div></div></section>
  <section id="projects" className="section projects-section"><div className="section-heading reveal"><div><span className="eyebrow">ENGINEERING LAB</span><h2>Ideas into <em>reality.</em></h2></div><p>From sensor signals to physical motion. Explore documented prototypes, firmware logic and interactive system models.</p></div>
  <article className="feature"><div className="feature-photo concept-feature"><ProjectArt project={projects[0]}/><span>3D CONCEPT ILLUSTRATION</span></div><div className="feature-body"><span className="eyebrow">FEATURED PROJECT / ROBOTICS</span><h3>Human Following<br/>Robot<span>.</span></h3><p>{projects[0].summary}</p><div className="tags">{projects[0].tags.map(t=><span key={t}>{t}</span>)}</div><div className="feature-actions"><a className="primary" href="/projects/robot/">Explore project</a><button className="outline" onClick={()=>setProject(projects[0])}>Quick preview</button><a className="altlink photo-jump" href="/projects/robot/#photos">Prototype photos ↗</a></div></div></article>
  <div className="filter-line"><div className="filters" aria-label="Project filters">{filters.map(f=><button aria-pressed={filter===f} className={filter===f?"active":""} key={f} onClick={()=>{setSlide(0);setFilter(f)}}>{f}</button>)}</div><span>{projects.filter(p=>filter==="All work"||p.category===filter).length} PROJECTS</span></div>
  <style>{`
@media(max-width:680px) and (prefers-reduced-motion:no-preference){@keyframes ayEnter{from{opacity:.65;transform:perspective(900px) rotateY(12deg) scale(.94)}}}
.swipe-tip,.swipe-dots,.edge-art{display:none}
@media(max-width:680px){
#projects .project-grid{position:relative;min-width:0;overflow:hidden;touch-action:pan-y pinch-zoom;user-select:none;cursor:grab;margin:0 -5%;padding:0 9%;--shift:0px;--turn:0deg}
.project-grid .current,.edge-art{transition:transform .3s ease-out;transform:perspective(850px) translateX(var(--shift)) rotateY(var(--turn));border-radius:18px;background:#121418;border:1px solid #34363d;overflow:hidden}
.project-grid.dragging>*{transition:none}
.project-grid .project-card{border:none;background:none;transform:none}
.project-grid .project-image.project-concept{aspect-ratio:1.16}
.project-grid .card-content{padding:16px;gap:8px}
.project-grid .card-content h3{font-size:clamp(20px,5.7vw,26px)}
.project-grid .project-bottom{padding:15px 0 0}
.project-bottom strong{font-size:14px}
.project-grid .project-bottom span{display:none}
.project-grid .repo{position:absolute;right:16px;bottom:1px;padding:14px 0}
.edge-art{display:block;position:absolute;width:82%;inset:0 auto 0 9%;opacity:.58;transform:perspective(920px) translateX(calc(var(--side)*96% + var(--shift))) rotateY(calc(var(--side)*-19deg + var(--turn))) scale(.92)}
.edge-art img{width:100%;aspect-ratio:1.16;object-fit:cover}
.deck-nav{width:90%;margin-inline:auto}
.deck-nav button.outline{padding:0;width:44px;height:44px;border-radius:50%;font-size:22px;min-width:44px}
.deck-nav button:last-child:enabled,.swipe-dots i.active{background:var(--accent);color:#090909}
.deck-nav button:disabled{opacity:.35}
.deck-nav span{font:12px monospace;white-space:nowrap}
.swipe-dots{display:flex;gap:4px}
.swipe-dots i{width:5px;height:5px;background:#555;border-radius:4px}
.swipe-dots i.active{width:16px}
.swipe-tip{display:block;text-align:center;font-size:13px;margin-top:15px;color:#bbb}
}
@media(prefers-reduced-motion:reduce){.project-grid .current,.edge-art{transition:none!important;--turn:0deg!important}}
`}</style>
  <div key={filter} className="project-grid" onDragStart={e=>{if(mobile)e.preventDefault()}}
   onPointerDown={e=>{
    if(!mobile||!e.isPrimary||e.button!==0||shown.length<2)return;
    drag.current={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,active:false};
   }}
   onPointerMove={e=>{
    const g=drag.current,el=e.currentTarget;
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(!g.active){
     if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
     if(Math.abs(dy)>Math.abs(dx)){drag.current=null;return}
     g.active=true;el.setPointerCapture(g.id);el.classList.add('dragging');
    }
    const limit=el.clientWidth*.72;
    const x=Math.max(-limit,Math.min(limit,dx))*((dx>0&&!slide)||(dx<0&&slide===shown.length-1) ? 0.16 : 1);
    el.style.setProperty('--shift',x+'px');el.style.setProperty('--turn',x/limit*16+'deg');
   }}
   onPointerUp={finishSwipe} onPointerCancel={finishSwipe} onLostPointerCapture={e=>{if(e.target===e.currentTarget)finishSwipe(e)}}
   onKeyDown={e=>{if(mobile&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveSlide(e.key==='ArrowLeft'?-1:1)}}}>
   {mobile&&[-1,1].map(side=>shown[slide+side]&&<div key={side} aria-hidden="true" className="edge-art" style={{'--side':side} as React.CSSProperties} onClick={()=>moveSlide(side)}><img draggable={false} alt="" loading="lazy" src={'/media/'+shown[slide+side].id+'.webp'}/></div>)}
   {shown.map((p,i)=><article key={p.id} style={mobile&&slide===i?{animation:"ayEnter .32s ease-out"}:undefined} className={"project-wrap "+(slide===i?"current":"")}><a className="project-card" href={"/projects/"+p.id+"/"}><div className="project-image project-concept"><ProjectArt project={p}/><span>3D CONCEPT ILLUSTRATION</span></div><div className="card-content"><span className="category">{p.category} · {p.status}</span><h3>{p.title}</h3><p>{p.summary}</p><div className="project-bottom"><span>{p.tags.slice(0,2).join(" / ")}</span><strong>View details</strong></div></div></a><a className="repo" href={repo(p.id)} target="_blank" rel="noopener noreferrer" aria-label={"Open "+p.title+" on GitHub"}>GitHub ↗</a></article>)}</div>
  <div className="deck-nav"><button className="outline" aria-label="Previous project" disabled={!slide} onClick={()=>moveSlide(-1)}>←</button>
  <div className="swipe-dots" aria-hidden="true">{shown.map((p,i)=><i key={p.id} className={i===slide?'active':''}/>)}</div>
  <span aria-live="polite">{slide+1} / {shown.length}</span>
  <button className="outline" aria-label="Next project" disabled={slide>=shown.length-1} onClick={()=>moveSlide(1)}>→</button></div>
  {shown.length>1&&<p className="swipe-tip">↔　Swipe or drag to explore</p>}</section>
  <section id="skills" className="section skills-section"><div className="section-heading reveal"><div><span className="eyebrow">INTERACTIVE ELECTRONICS LAB</span><h2>Explore my <em>skills.</em></h2></div><p>Explore six connected engineering domains through a 3D circuit board. Select an electronic device to reveal the related skills and technologies.</p></div><div className="skills-layout"><Universe selected={selectedSkill} onSelect={setSelectedSkill}/><div className="skill-info"><div className="skill-select">{skills.map((s,i)=><button key={s.title} style={{"--domain":s.color} as React.CSSProperties} aria-pressed={selectedSkill===i} className={selectedSkill===i?"selected":""} onClick={()=>setSelectedSkill(i)}><i/>{s.title}</button>)}</div><div className="skill-detail" aria-live="polite"><span className="eyebrow">{skills[selectedSkill].sub}</span><h3>{skills[selectedSkill].title}<span>.</span></h3><p>{skills[selectedSkill].desc}</p><div className="tags">{skills[selectedSkill].items.map(x=><span key={x}>{x}</span>)}</div>{selectedSkill<4?<a className="dark-link related" href={"/projects/"+["robot","home","robot","esp"][selectedSkill]+"/"}>View {projects.find(p=>p.id===["robot","home","robot","esp"][selectedSkill])?.title}</a>:<a className="related" href="#future" onClick={()=>{const d=document.querySelector<HTMLDetailsElement>(".plans");if(d)d.open=true}}>View planned work</a>}</div></div></div></section>
  <section id="journey" className="section journey-section"><div className="section-heading reveal"><div><span className="eyebrow">PROFESSIONAL JOURNEY</span><h2>Always <em>building.</em></h2></div><p>From classroom fundamentals to practical robotics and embedded systems.</p></div><div className="timeline"><article><span>2021 — 2025</span><div><h3>B.Tech — ECE</h3><strong>Siddhartha Institute of Engineering and Technology</strong><p>Engineering foundations in electronics, communication and embedded systems.</p></div></article><article><span>OCT 2024</span><div><h3>Digital Intermediate Job Simulation</h3><strong>Ford via Forage</strong><p>Completed tasks on analog sensors and microcontroller programming.</p></div></article><article><span>SEP 2025 — APR 2026</span><div><h3>Robotics Trainer</h3><strong>Leap Robots LLP</strong><p>Set up robotics demonstrations, documented circuit and firmware exercises, and guided hardware and software troubleshooting.</p></div></article><article><span>CURRENT LEARNING</span><div><h3>Embedded software development</h3><strong>Emertxe training & self-directed learning</strong><p>Strengthening C, Linux, data structures, real-time systems and low-level programming.</p></div></article></div><a className="outline" href="/resume/">Read professional résumé</a></section>
  <Credentials/><section id="future" className="section future"><div className="section-heading reveal"><div><span className="eyebrow">NEXT IN THE LAB</span><h2>The next <em>challenge.</em></h2></div><p>What I plan to build next.</p></div><details className="plans"><summary>Explore six planned projects</summary><div className="future-grid">{[["Real-Time Firmware","STM32 + FreeRTOS","Task scheduling and hardware interfaces"],["Linux Device Driver","Kernel modules","Character driver and GPIO"],["Automotive CAN","CAN protocol","ECU messaging and diagnostics"],["Custom Bootloader","Flash + UART","Firmware update verification"],["Embedded IoT Monitor","Sensor telemetry","Logging and fault detection"],["AI Vlogging Robot","Robotics + vision","Person tracking and camera control"]].map(([title,sub,desc])=><div key={title}><span>{sub}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></details></section>
  <section id="contact" className="section contact"><div><span className="eyebrow">LET’S CONNECT</span><h2>Let’s engineer<br/><em>something great.</em></h2><p>I’m looking for Embedded Systems Engineer, IoT Engineer and Robotics Engineer roles in Hyderabad or Bengaluru.</p><div className="contact-links"><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a><button onClick={share}>{shareText}</button></div></div><Contact/></section>
 </main><footer><a className="logo" href="#home">AY<span>.</span></a><span>© 2026 Avula Yogesh · Hyderabad, India</span><a href="#home">Back to top</a></footer>
 {currentProject&&<ProjectDialog project={currentProject} close={()=>setProject(null)}/>}
 {intro&&<div className="cinematic" role="dialog" aria-modal="true" aria-label="Cinematic introduction"><div className="circuit-background"/><div className="intro-word"><Chip/>AVULA YOGESH<span>.</span></div><button onClick={()=>setIntro(false)}>Skip intro</button></div>}
 </>
}

