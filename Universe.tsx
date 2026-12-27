"use client";
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from "react";
import {skills} from "./projects";
const modules=[
 {symbol:"C",name:"FIRMWARE",part:"MCU",x:50,y:50,kind:"mcu"},
 {symbol:"",name:"CONTROLLER",part:"GPIO / ADC",x:19,y:24,kind:"board"},
 {symbol:"",name:"MOTOR CONTROL",part:"PWM",x:81,y:25,kind:"motor"},
 {symbol:"",name:"WIRELESS",part:"RF MODULE",x:18,y:77,kind:"wireless"},
 {symbol:"",name:"TIMING",part:"OSC / RTOS",x:81,y:77,kind:"scope"},
 {symbol:"",name:"MEMORY",part:"LINUX",x:50,y:83,kind:"memory"}
];
function Device({kind,symbol}:{kind:string;symbol:string}){
 return <div className={"ece-device device-"+kind} aria-hidden="true">
 {kind==="mcu"?<><span className="chip-mark">{symbol}<small>FIRMWARE</small></span><div className="pins pins-top"/><div className="pins pins-bottom"/><div className="pins pins-left"/><div className="pins pins-right"/></>:
 kind==="motor"?<><i className="motor-body"/><i className="motor-cap"/><i className="motor-shaft"/></>:
 kind==="scope"?<><div className="scope-screen"><i/><i/><i/><i/><i/></div><div className="scope-knobs"><i/><i/></div></>:
 kind==="wireless"?<><span className="rf-chip"/><i className="rf-antenna"/><i className="module-led"/></>:
 <><div className="mini-chip"/><div className="mini-pin-left"/><div className="mini-pin-right"/><i className="module-led"/>{kind==="board"&&<div className="usb-port"/>}</>}
 </div>
}
export default function Universe({selected,onSelect}:{selected:number;onSelect:(i:number)=>void}){
 const [running,setRunning]=useState(true),[angle,setAngle]=useState(-12),[zoom,setZoom]=useState(1),[flat,setFlat]=useState(false);
 const drag=useRef<{x:number;a:number}|null>(null);
 useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)setRunning(false)},[]);
 const handleDown=(e:PointerEvent<HTMLDivElement>)=>{if((e.target as HTMLElement).closest("button"))return;drag.current={x:e.clientX,a:angle};e.currentTarget.setPointerCapture(e.pointerId)};
 return <div className={"pcb-lab "+(!running?"paused":"")} aria-label="Interactive 3D electronics board">
  <div className="pcb-lab-head"><span><i/> 3D CIRCUIT LAB</span><span>Drag board to rotate · select a device</span></div>
  <div className="pcb-viewport" onPointerDown={handleDown} onPointerMove={e=>{if(drag.current)setAngle(Math.max(-48,Math.min(48,drag.current.a+(e.clientX-drag.current.x)*.28)))}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
   <div className="pcb-perspective" style={{"--board-angle":angle+"deg","--board-zoom":zoom,"--board-tilt":flat?"0deg":"48deg"} as CSSProperties}>
    <div className="pcb-plane">
     <div className="pcb-mount m1"/><div className="pcb-mount m2"/><div className="pcb-mount m3"/><div className="pcb-mount m4"/>
     {Array.from({length:24},(_,i)=><span key={i} className="pcb-resistor" style={{left:(9+(i%8)*11.7)+"%",top:(i<8?7:i<16?93:38)+"%",transform:"rotate("+(i%2===0?0:90)+"deg)"}}/>)}
     {[{x:19,y:24},{x:81,y:25},{x:18,y:77},{x:81,y:77},{x:50,y:83}].map((p,i)=><div key={i} className={"pcb-trace "+((selected===0||selected===i+1)?"hot":"")} style={{"--trace-color":skills[i+1].color,left:Math.min(p.x,50)+"%",top:Math.min(p.y,50)+"%",width:Math.max(1,Math.abs(p.x-50))+"%",height:Math.abs(p.y-50)+"%",borderLeft:p.x<50?"2px solid":undefined,borderRight:p.x>=50?"2px solid":undefined,borderTop:p.y<50?"2px solid":undefined,borderBottom:p.y>=50?"2px solid":undefined} as CSSProperties}><i/></div>)}
     {modules.map((m,i)=><button type="button" key={m.kind} className={"pcb-module "+(selected===i?"active":"")} style={{left:m.x+"%",top:m.y+"%","--signal":skills[i].color} as CSSProperties} onClick={()=>onSelect(i)} aria-pressed={selected===i} aria-label={skills[i].title+" "+m.name}><Device kind={m.kind} symbol={m.symbol}/><span className="device-label">{m.name}</span></button>)}
    </div>
   </div>
  </div>
  <div className="pcb-lab-footer"><div className="pcb-selected"><i style={{background:skills[selected].color}}/>{skills[selected].title} <span>· {modules[selected].part}</span></div><div className="pcb-controls"><button type="button" onClick={()=>setRunning(!running)}>{running?"Pause signals":"Run signals"}</button><button type="button" aria-label="Rotate circuit board left" onClick={()=>setAngle(a=>Math.max(-48,a-12))}>Rotate left</button><button type="button" aria-label="Rotate circuit board right" onClick={()=>setAngle(a=>Math.min(48,a+12))}>Rotate right</button><button type="button" onClick={()=>setFlat(!flat)}>{flat?"3D view":"Top view"}</button><button type="button" onClick={()=>{setAngle(-12);setZoom(1);setFlat(false)}}>Reset</button><label>Zoom <input aria-label="Board zoom" type="range" min=".8" max="1.15" step=".05" value={zoom} onChange={e=>setZoom(+e.target.value)}/></label></div></div>
 </div>
}
