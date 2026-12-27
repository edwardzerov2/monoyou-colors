import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Celestial} from './Celestial';
import type {Mode} from './preferences';

export function CelestialJourney({fromMode,mode,onComplete}:{fromMode:Mode;mode:Mode;onComplete:()=>void}) {
 const origin=useRef({top:window.scrollY,height:window.innerHeight});
 const stage=useRef<HTMLDivElement>(null);
 const outgoing=useRef<HTMLDivElement>(null);
 const incoming=useRef<HTMLDivElement>(null);
 const auroraGlow=useRef<SVGPathElement>(null);
 const auroraCore=useRef<SVGPathElement>(null);
 const ornaments=useRef<SVGGElement>(null);
 const trail=useRef<SVGSVGElement>(null);
 useEffect(()=>{
  const oldLuminary=outgoing.current;
  const newLuminary=incoming.current;
  if(!oldLuminary||!newLuminary){onComplete();return}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){onComplete();return}
  const corner=document.querySelector('.celestial-corner');
  const rect=corner?.getBoundingClientRect();
  const stageRect=stage.current?.getBoundingClientRect();
  if(!stageRect){onComplete();return}
  const size=rect?.width??80;
  const width=stageRect.width;
  const height=stageRect.height;
  // The journey is positioned in the page, while the corner is measured in
  // viewport coordinates. Use the stage's actual origin for both the orbit
  // and its trail, without moving the landing point below the mobile header.
  const finish={x:rect?rect.left-stageRect.left:width-size-24,
                y:rect?rect.top-stageRect.top:96};
  trail.current?.setAttribute('viewBox',`0 0 ${width} ${height}`);
  for(const node of [oldLuminary,newLuminary]){node.style.width=`${size}px`;node.style.height=`${size}px`}
  const sample=(a:{x:number;y:number},c:{x:number;y:number},b:{x:number;y:number},opacity:(t:number)=>number)=>
   Array.from({length:41},(_,i)=>{
    const t=i/40,inv=1-t;
    const x=inv*inv*a.x+2*inv*t*c.x+t*t*b.x;
    const y=inv*inv*a.y+2*inv*t*c.y+t*t*b.y;
    return {offset:t,transform:`translate3d(${x}px,${y}px,0)`,opacity:opacity(t)};
   });
  const start={x:-size*.85,y:height-size*.92};
  const control={x:(start.x+finish.x)*.5,y:finish.y};
  const extension=(width+size-finish.x)/Math.max(1,finish.x-start.x);
  const leaveStart=finish;
  const leaveControl={x:finish.x+extension*(finish.x-control.x),y:finish.y+extension*(finish.y-control.y)};
  const leaveEnd={x:finish.x+extension*2*(finish.x-control.x)+extension*extension*(finish.x-2*control.x+start.x),y:finish.y+extension*2*(finish.y-control.y)+extension*extension*(finish.y-2*control.y+start.y)};
  const curve=`M ${start.x+size/2} ${start.y+size/2} Q ${control.x+size/2} ${control.y+size/2} ${finish.x+size/2} ${finish.y+size/2} Q ${leaveControl.x+size/2} ${leaveControl.y+size/2} ${leaveEnd.x+size/2} ${leaveEnd.y+size/2}`;
  auroraGlow.current?.setAttribute('d',curve);
  auroraCore.current?.setAttribute('d',curve);
  ornaments.current?.replaceChildren();
  for(let i=2;i<19;i++){
   const t=i/20,inv=1-t;
   const x=inv*inv*start.x+2*inv*t*control.x+t*t*finish.x+size/2;
   const y=inv*inv*start.y+2*inv*t*control.y+t*t*finish.y+size/2;
   const mark=document.createElementNS('http://www.w3.org/2000/svg',i%4===0?'circle':'path');
   if(i%4===0){mark.setAttribute('cx',String(x));mark.setAttribute('cy',String(y));mark.setAttribute('r','4')}
   else {const dx=2*(inv*(control.x-start.x)+t*(finish.x-control.x)),dy=2*(inv*(control.y-start.y)+t*(finish.y-control.y));const length=Math.hypot(dx,dy);const nx=-dy/length*3,ny=dx/length*3;mark.setAttribute('d',`M ${x-nx} ${y-ny} L ${x+nx} ${y+ny}`)}
   ornaments.current?.append(mark);
  }
  const options:KeyframeAnimationOptions={duration:3400,easing:'linear',fill:'both'};
  const oldAnimation=oldLuminary.animate(sample(leaveStart,leaveControl,leaveEnd,t=>1-t),options);
  const newAnimation=newLuminary.animate(sample(start,control,finish,t=>Math.min(1,.12+t*1.5)),options);
  let landingTimeout:number|undefined;
  let landingFade:Animation|undefined;
  newAnimation.onfinish=()=>{
   corner?.classList.add('landing');
   trail.current?.classList.add("trail-fading");
   // Crossfade the moving symbol into the resting symbol at the same point.
   landingFade=newLuminary.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease',fill:'forwards'});
   landingTimeout=window.setTimeout(onComplete,1100);
  };
  const alignOnResize=()=>{
   const nextStage=stage.current?.getBoundingClientRect();
   const nextCorner=corner?.getBoundingClientRect();
   if(!nextStage||!nextCorner)return;
   if(Math.abs(nextCorner.left-nextStage.left-finish.x)>.5 ||
      Math.abs(nextCorner.top-nextStage.top-finish.y)>.5 ||
      Math.abs(nextCorner.width-size)>.5)onComplete();
  };
  window.addEventListener('resize',alignOnResize);
  return()=>{
   window.removeEventListener('resize',alignOnResize);
   window.clearTimeout(landingTimeout);
   corner?.classList.remove('landing');
   landingFade?.cancel();
   oldAnimation.cancel();
   newAnimation.cancel();
  };
 },[onComplete]);
 return <div ref={stage} className="celestial-journey" style={{top:origin.current.top,height:origin.current.height}} aria-hidden="true">
  <svg ref={trail} className="journey-aurora" viewBox={`0 0 ${window.innerWidth} ${window.innerHeight}`} preserveAspectRatio="none"><defs><linearGradient id="journey-aurora-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="var(--island2)" stopOpacity="0"/><stop offset="48%" stopColor="var(--text)" stopOpacity=".58"/><stop offset="100%" stopColor="var(--grayscale-step1)" stopOpacity="0"/></linearGradient></defs><path ref={auroraGlow} className="aurora-glow" pathLength="1"/><path ref={auroraCore} className="aurora-core" pathLength="1"/><g ref={ornaments} className="orbit-markings"/></svg>
  <div ref={outgoing} className="journey-outgoing"><Celestial mode={fromMode}/></div>
  <div ref={incoming} className="journey-incoming"><Celestial mode={mode}/></div>
 </div>;
}

export function Sky({mode,journeying=false}:{mode:Mode;journeying?:boolean;journeyFromMode?:Mode}) {
  const skyRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const update=()=>{frame=0;skyRef.current?.style.setProperty("--depth-scroll",`${reduced.matches?0:scrollY*1440/innerWidth}px`)};
    const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    const route=()=>{const index=location.hash==="#about"?3:location.hash==="#docs"?2:location.hash==="#apps"?1:0;skyRef.current?.style.setProperty("--sky-x",`${reduced.matches?0:-index*22}px`)};
    const refresh=()=>{update();route()};
    refresh();addEventListener("scroll",scroll,{passive:true});addEventListener("resize",refresh);addEventListener("hashchange",route);reduced.addEventListener("change",refresh);
    return()=>{cancelAnimationFrame(frame);removeEventListener("scroll",scroll);removeEventListener("resize",refresh);removeEventListener("hashchange",route);reduced.removeEventListener("change",refresh)};
  },[]);
  const [sceneHeight,setSceneHeight]=useState(1000);
  useLayoutEffect(()=>{
    const shell=document.querySelector('.site-shell');
    if(!shell)return;
    const update=()=>setSceneHeight(Math.max(1000,shell.clientHeight*1440/Math.max(1,shell.clientWidth)));
    update();
    const observer=new ResizeObserver(update);
    observer.observe(shell);
    return()=>observer.disconnect();
  },[]);
  const stars=Array.from({length:Math.ceil(78*sceneHeight/1000)},(_,i)=>({
    x:(i*173+31)%1440,
    y:(i*97+23)%sceneHeight,
    radius:i%9===0?1.8:i%3===0?1.1:.65,
  }));
  const cloudRepeat=sceneHeight>1400?sceneHeight*.56:0;
  return <div ref={skyRef} className={'world-sky '+mode+(journeying?' journeying':'')} aria-hidden="true">
    <div className="sky-atmosphere"/>
    <div className="night-atmosphere"/>
    <svg className="star-field" viewBox={`0 0 1440 ${sceneHeight}`} preserveAspectRatio="xMidYMin meet">
      {[0,1,2].map(depth=><g key={depth} className={`star-depth star-depth-${depth}`}>{stars.map((s,i)=>i%3===depth?<circle className={`twinkle twinkle-${i%5}`} key={i} cx={s.x} cy={s.y} r={s.radius} opacity={.3+(i%5)*.12}/>:null)}</g>)}
      <g className="sky-constellation" fill="none"><path d="M43 190L91 152L135 210L114 278 M1210 400L1275 356L1320 395L1295 460"/><circle cx="91" cy="152" r="4"/><circle cx="1275" cy="356" r="4"/></g>
      {cloudRepeat>0&&<g className="sky-constellation" transform={`translate(0 ${cloudRepeat})`} fill="none"><path d="M43 190L91 152L135 210L114 278 M1210 400L1275 356L1320 395L1295 460"/><circle cx="91" cy="152" r="4"/><circle cx="1275" cy="356" r="4"/></g>}
      <g className="sky-crosses"><path d="M1355 84v12m-6-6h12 M74 471v10m-5-5h10 M1186 643v12m-6-6h12 M481 54v10m-5-5h10"/></g>
    </svg>
    <svg className="cloud-field" viewBox={`0 0 1440 ${sceneHeight}`} preserveAspectRatio="xMidYMin meet">
      <g className="cloud-depth"><g className="cloud-bank">
        <g className="cloud cloud-one" transform="translate(160 0)"><path d="M-85 218C-75 187-49 174-18 182C-5 139 56 126 86 156C122 142 162 164 163 194C195 183 227 196 235 216C259 212 284 224 293 239H-85Z"/><path className="cloud-contour" d="M-20 239H311 M47 249H227 M28 191C44 173 67 175 79 184 M113 213H190"/></g>
        <g className="cloud cloud-two"><path d="M895 108C904 90 920 83 941 88C948 58 984 49 1008 70C1042 51 1075 75 1076 96C1102 89 1122 101 1128 117H895Z"/><path className="cloud-contour" d="M880 126H1148 M934 137H1090"/></g>
        <g className="cloud cloud-three" transform="translate(-330 0)"><path d="M1226 548C1234 522 1262 509 1284 518C1298 477 1352 468 1377 499C1415 485 1452 509 1456 537C1483 528 1509 539 1515 560H1226Z"/><path className="cloud-contour" d="M1215 571H1460 M1268 581H1420"/></g>
      </g>
      {cloudRepeat>0&&<g className="cloud-bank cloud-bank-lower" transform={`translate(0 ${cloudRepeat})`}>
        <g className="cloud cloud-one" transform="translate(160 0)"><path d="M-85 218C-75 187-49 174-18 182C-5 139 56 126 86 156C122 142 162 164 163 194C195 183 227 196 235 216C259 212 284 224 293 239H-85Z"/></g>
        <g className="cloud cloud-two"><path d="M895 108C904 90 920 83 941 88C948 58 984 49 1008 70C1042 51 1075 75 1076 96C1102 89 1122 101 1128 117H895Z"/></g>
        <g className="cloud cloud-three" transform="translate(-330 0)"><path d="M1226 548C1234 522 1262 509 1284 518C1298 477 1352 468 1377 499C1415 485 1452 509 1456 537C1483 528 1509 539 1515 560H1226Z"/></g>
      </g>}
      </g>
    </svg>
    <div className="celestial-corner">
      <div className={`resting-luminary resting-${mode}`}><Celestial mode={mode}/></div>
    </div>
  </div>;
}
