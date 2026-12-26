import {useEffect,useRef,useId} from 'react';
import type {Mode} from './preferences';
import userGolem from './assets/user-golem.svg?raw';

const userGolemPaths=userGolem.match(/<g id="artwork"[\s\S]*?<\/g>/)?.[0]??'';

export function Laboratory({palette,mode,lang,rotation}:{palette:string;mode:Mode;lang:'pt-BR'|'en'|'es';rotation:number}) {
  const id=useId().replace(/:/g,'');
  const scene=useRef<SVGSVGElement>(null);
  const mounted=useRef(false);
  useEffect(()=>{
    if(!mounted.current){mounted.current=true;return;}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const animations=Array.from(scene.current?.querySelectorAll('.transmutation')??[]).map((el,i)=>el.animate(
      [{opacity:.15},{opacity:.9,offset:.4},{opacity:.4}],
      {duration:850,delay:i*45,easing:'ease-out'}
    ));
    return()=>animations.forEach(a=>a.cancel());
  },[palette,mode]);
  const label=lang==='pt-BR'?'Laboratório alquímico com um golem de pedra, frascos, cristais e um livro aberto, nas cores da paleta selecionada.':lang==='es'?'Laboratorio alquímico con un gólem de piedra, frascos, cristales y un libro abierto, con los colores de la paleta seleccionada.':'An alchemical laboratory with a stone golem, flasks, crystals and an open book, in the selected palette colors.';
  return <div className="laboratory"><svg ref={scene} viewBox="0 0 640 510" role="img" aria-label={label}>
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--base)"/><stop offset="1" stopColor="var(--surface0)" stopOpacity="0"/></linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--text)" stopOpacity=".09"/><stop offset="1" stopColor="var(--surface2)" stopOpacity=".35"/></linearGradient>
    </defs>
    <g fill="none" stroke="var(--subtext)" strokeWidth=".8" opacity=".28">
      <path d="M92 365V185A228 160 0 0 1 548 185V365 M104 365V185A216 148 0 0 1 536 185V365"/>
      <path d="M82 366H558 M82 373H558 M320 18V8 M86 185H67 M553 185H572"/>
      <path d="M144 76L138 66 M496 76L502 66 M214 32L211 22 M426 32L429 22"/>
    </g>
    <path d="M105 365V185A215 147 0 0 1 535 185V365Z" fill={`url(#${id}-wall)`}/>
    <g stroke="var(--overlay2)" strokeWidth="1" fill="none" opacity=".7">
      <path d="M113 214H171 M113 252H151 M469 138H523 M485 177H532 M465 218H529 M475 258H531 M174 112H210 M431 95H465"/>
      <path d="M141 214V232H113 M505 138V157H532 M496 218V238H533"/>
    </g>
    <g className="lab-halo" fill="none" stroke="var(--subtext)" strokeWidth=".8" opacity=".45">
      <circle cx="365" cy="177" r="107"/><circle cx="365" cy="177" r="99"/>
      <path d="M365 71L457 230H273Z M365 283L273 124H457Z" opacity=".35"/>
      {Array.from({length:24},(_,i)=><path key={i} d="M365 70V76" transform={`rotate(${i*15} 365 177)`}/>)}
      <path d="M365 56V44 M358 50H372 M365 298V310 M358 304H372 M244 177H232 M238 170V184 M486 177H498 M492 170V184"/>
    </g>
    <g fill="var(--surface1)" stroke="var(--subtext)" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M124 203H245L257 212H132Z"/><path d="M132 212H257V218H132Z" fill="var(--overlay0)"/>
      <path d="M146 218V239L158 218 M230 218V239L242 218" fill="none"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M148 167V142H162V167L172 190Q173 200 163 202H146Q136 200 138 190Z" fill={`url(#${id}-glass)`}/>
      <path d="M141 185H169L171 192Q171 199 162 200H147Q139 199 140 193Z" fill="var(--grayscale-step3)"/>
      <path d="M146 140H164V146H146Z" fill="var(--accent)"/>
      <path d="M188 172V158H201V172Q217 179 213 193Q210 202 195 202Q179 202 177 191Q175 178 188 172Z" fill={`url(#${id}-glass)`}/>
      <path d="M179 185Q195 180 212 185Q216 201 195 201Q178 201 179 185Z" fill="var(--grayscale-step1)"/>
      <path d="M186 155H203V160H186Z" fill="var(--accent)"/>
      <rect x="227" y="170" width="15" height="32" rx="3" fill="var(--overlay1)"/>
      <path d="M225 169H244V174H225Z" fill="var(--accent)"/>
      <path d="M151 153V172 M186 180L183 185" stroke="var(--text)" opacity=".6"/>
    </g>
    <g className="transmutation" opacity=".4" fill="none" stroke="var(--text)" strokeWidth=".8">
      <path d="M183 130L191 117L199 130Z M185 126H197 M149 116V108M145 112H153"/>
      <circle cx="213" cy="113" r="2"/><circle cx="167" cy="127" r="1"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M109 335L262 335L286 350H130Z" fill="var(--surface2)"/>
      <path d="M130 350H286V360H130Z" fill="var(--overlay1)"/>
      <path d="M141 360V431H152V360 M259 360V421H270V360" fill="var(--overlay0)"/>
      <path d="M152 402H259" fill="none"/>
      <path d="M138 369H276 M146 423H153" stroke="var(--overlay2)"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M156 284V256H174V284L197 321Q200 334 187 336H145Q132 334 135 321Z" fill={`url(#${id}-glass)`}/>
      <path d="M143 309Q158 302 185 309L195 324Q197 332 186 334H146Q136 332 138 324Z" fill="var(--grayscale-step2)"/>
      <ellipse cx="165" cy="309" rx="22" ry="4" fill="var(--grayscale-step4)" stroke="none"/>
      <path d="M153 253H177V260H153Z" fill="var(--accent)"/>
      <path d="M161 268V286L148 308" stroke="var(--text)" opacity=".5" fill="none"/>
      <circle cx="157" cy="319" r="2" fill="var(--text)" stroke="none" opacity=".6"/>
    </g>
    <g className="transmutation" opacity=".4" stroke="var(--subtext)" fill="none">
      <path d="M164 243C152 232 178 231 166 219 M177 246C188 238 170 234 179 228"/>
      <circle cx="151" cy="232" r="2"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1" strokeLinejoin="round">
      <path d="M200 320L232 316L259 329L231 342Z" fill="var(--base)"/>
      <path d="M231 342L259 329V333L231 347L200 325V320Z" fill="var(--overlay0)"/>
      <path d="M231 342V347 M203 322L232 339L255 329" fill="none"/>
      <path d="M208 322L226 332 M214 320L229 329 M235 325L247 329 M233 330L240 332" strokeWidth=".7"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M321 402L443 402L473 425L347 448L301 427Z" fill="var(--base)"/>
      <path d="M301 427L347 448L473 425V437L347 460L301 439Z" fill="var(--surface2)"/>
      <path d="M347 448V460 M310 432L347 451L463 431" fill="none" opacity=".6"/>
    </g>
    <g className="portrait-plaque">
      <path d="M272 152H456V346H272Z" fill="var(--base)" stroke="var(--subtext)" strokeWidth="1.2"/>
      <path d="M278 158H450V340H278Z" fill="var(--surface0)" stroke="var(--overlay2)" strokeWidth=".8"/>
      <path d="M285 165H443V333H285Z" fill="var(--surface1)" stroke="var(--subtext)" strokeWidth=".55"/>
      <svg x="287" y="167" width="154" height="164" viewBox="120 70 440 480" preserveAspectRatio="xMidYMid meet" dangerouslySetInnerHTML={{__html:userGolemPaths}}/>
      <path d="M264 153H272V348H264 M456 153H464V348H456" fill="var(--overlay0)" stroke="var(--subtext)" strokeWidth=".8"/>
      <path d="M347 152V142H380V152 M351 142L364 131L376 142 M334 347V357H394V347" fill="none" stroke="var(--subtext)" strokeWidth="1.2"/>
      <circle className="transmutation" cx="364" cy="141" r="3" fill="var(--accent)"/>
    </g>
    <g stroke="var(--subtext)" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M498 368L510 337L526 356L523 389L508 399Z" fill="var(--grayscale-step2)"/>
      <path d="M510 337L510 379L508 399 M510 379L526 356" fill="none"/>
      <path d="M482 386L482 359L496 348L503 374L496 400Z" fill="var(--overlay2)"/>
      <path d="M496 348L490 379L496 400 M490 379L482 359" fill="none"/>
      <path d="M516 389L532 369L543 380L531 403L512 410Z" fill="var(--grayscale-step1)"/>
      <path d="M532 369L526 393L512 410 M526 393L543 380" fill="none"/>
      <path d="M477 403L499 396L516 407L535 402L542 410L512 420L479 413Z" fill="var(--surface2)"/>
    </g>
    <g fill="none" stroke="var(--subtext)" strokeWidth=".8" opacity=".55">
      <ellipse cx="355" cy="453" rx="166" ry="27"/><ellipse cx="355" cy="453" rx="155" ry="21"/>
      <path d="M235 435L355 477L476 436 M250 473L355 428L464 473 M181 453H198 M513 453H529"/>
      <path d="M94 440H177 M121 451H163 M510 435H562 M544 444H575"/>
      <circle cx="355" cy="486" r="3"/><path d="M355 489V497 M349 493H361"/>
    </g>
    <g className="lab-orbit transmutation" style={{transform:`rotate(${rotation}deg)`,transformOrigin:'365px 177px'}} fill="var(--text)" opacity=".4">
      <circle cx="365" cy="71" r="2.5"/><circle cx="273" cy="230" r="2"/><circle cx="457" cy="230" r="2"/>
    </g>
  </svg></div>;
}
