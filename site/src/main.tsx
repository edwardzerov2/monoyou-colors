import React, {useState, useEffect, useLayoutEffect, useRef, useCallback, type CSSProperties} from 'react';
import {LanguagePicker} from './LanguagePicker';
import {Sky,CelestialJourney} from './Sky';
import {Laboratory} from './Laboratory';
import {Celestial, AlchemyRing} from './Celestial';
import {timeDefaults, detectLanguage, readPreference, savePreference, type Mode, type Language} from './preferences';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {parse} from 'yaml';
import './style.css';
import './world.css';

type Palette = {variant:string;colors:Record<string,string>;grayscale:Record<string,string>};
const files=import.meta.glob('../../palettes/{helius,Luna}/*.yaml',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
const palettes: Record<Mode,Record<string,Palette>> = {helius:{},luna:{}};
for(const [path,raw] of Object.entries(files)) {
 const p=parse(raw) as Palette;
 if (!p.variant || !p.colors || !p.grayscale) throw new Error(`Invalid palette: ${path}`);
 palettes[path.includes('/helius/')?'helius':'luna'][p.variant]=p;
}
const initialTime = timeDefaults();
const savedMode = readPreference('mode');
const initialMode:Mode = savedMode==='helius'||savedMode==='luna'?savedMode:initialTime.mode;
document.documentElement.dataset.mode=initialMode;
const families=[['crimson',25,'#CB8A84'],['copper',65,'#C39567'],['amber',105,'#A3A365'],['pine',145,'#7DAB7B'],['lagoon',185,'#57ADA3'],['slate',225,'#5BA7BD'],['cobalt',265,'#849CCB'],['amethyst',305,'#AB92C3'],['rose',345,'#BD86A7']] as const;
const copy={
 'pt-BR':{palettes:'Paletas',apps:'Ecossistema',docs:'Documentação',about:'Sobre',aboutTitle:'Uma identidade, muitos ambientes.',aboutBody:'MonoYou é um sistema de cores para levar uma identidade visual coerente a shells, aplicativos, ferramentas de linha de comando e gerenciadores de janelas.',aboutPhilosophy:'A mesma família de cor organiza superfícies, texto e acentos. Helius e Luna exploram essa identidade em ambientes claros e escuros.',aboutArt:'A linguagem alquímica representa a transformação: as cores mudam, enquanto a essência permanece.',tag:'Helius & Luna',title:'A alquimia da cor.\nA essência do simples.',intro:'Um sistema monocromático para interfaces tranquilas. Explore as nuances e encontre o seu tom.',explore:'Explore as paletas',hint:'Selecione uma cor para experimentar',family:'Cromática',preview:'Ateliê de transmutação',laboratory:'Laboratório',artCaption:'A mesma matéria. Uma nova essência.',roles:'Cada tom tem um papel.',rolesbody:'Das superfícies ao texto, uma hierarquia construída com a mesma família de cor.',copy:'Copiar',copied:'Cor copiada',failed:'Não foi possível copiar',export:'Baixar CSS',principle:'Discreto por natureza.',principlebody:'A cor acompanha o conteúdo. Superfícies próximas, contraste deliberado e acentos contidos dão unidade à interface.',applications:'Do sistema ao detalhe.',applicationsbody:'Conheça os projetos do ecossistema MonoYou.',cursor:'Cursores',folder:'Pastas',guide:'Entenda o sistema.',guidebody:'Uma introdução aos papéis das cores nas novas paletas.',surface:'Superfícies',surfacebody:'Surface 0 compõe o fundo principal. Base e Island criam regiões mais profundas; Surface 1 e 2 organizam camadas.',text:'Texto e hierarquia',textbody:'Text e Subtext distinguem conteúdo principal de informações de apoio. Verifique o contraste em cada aplicação.',accent:'Acentos',accentbody:'Accent identifica seleções e controles sem dominar a interface. As amostras da roda representam os matizes, não o token Accent.',footer:'Um sistema de cores. Muitas maneiras de se sentir em casa.',prototype:'Protótipo de navegação',back:'Voltar às paletas',selected:'Selecionada',language:'Idioma'},
 en:{palettes:'Palettes',apps:'Ecosystem',docs:'Documentation',about:'About',aboutTitle:'One identity, many environments.',aboutBody:'MonoYou is a color system that brings a coherent visual identity to shells, applications, command-line tools and window managers.',aboutPhilosophy:'One color family organizes surfaces, text and accents. Helius and Luna explore this identity in light and dark environments.',aboutArt:'The alchemical imagery represents transformation: colors change while their essence remains.',tag:'Helius & Luna',title:'The alchemy of color.\nThe essence of simplicity.',intro:'A monochromatic system for calm interfaces. Explore the nuances and find your tone.',explore:'Explore the palettes',hint:'Select a color to try it out',family:'Chromatic',preview:'The transmutation atelier',laboratory:'Laboratory',artCaption:'The same matter. A new essence.',roles:'Every shade has a role.',rolesbody:'From surfaces to text, a hierarchy built within the same color family.',copy:'Copy',copied:'Color copied',failed:'Could not copy',export:'Download CSS',principle:'Quiet by nature.',principlebody:'Color supports the content. Related surfaces, deliberate contrast and restrained accents bring the interface together.',applications:'From desktop to detail.',applicationsbody:'Discover projects in the MonoYou ecosystem.',cursor:'Cursors',folder:'Folders',guide:'Understand the system.',guidebody:'An introduction to color roles in the new palettes.',surface:'Surfaces',surfacebody:'Surface 0 is the main background. Base and Island create deeper regions; Surface 1 and 2 organize layers.',text:'Text and hierarchy',textbody:'Text and Subtext distinguish primary content from supporting information. Check contrast in each application.',accent:'Accents',accentbody:'Accent identifies selections and controls without dominating the interface. Wheel samples represent hues, not the Accent token.',footer:'One color system. Many ways to feel at home.',prototype:'Navigation prototype',back:'Back to palettes',selected:'Selected',language:'Language'},
 es:{palettes:'Paletas',apps:'Ecosistema',docs:'Documentación',about:'Acerca de',aboutTitle:'Una identidad, muchos entornos.',aboutBody:'MonoYou es un sistema de color que lleva una identidad visual coherente a shells, aplicaciones, herramientas de línea de comandos y gestores de ventanas.',aboutPhilosophy:'Una misma familia de color organiza superficies, texto y acentos. Helius y Luna exploran esta identidad en entornos claros y oscuros.',aboutArt:'El lenguaje alquímico representa la transformación: los colores cambian mientras la esencia permanece.',tag:'Helius & Luna',title:'La alquimia del color.\nLa esencia de lo simple.',intro:'Un sistema monocromático para interfaces tranquilas. Explora los matices y encuentra tu tono.',explore:'Explora las paletas',hint:'Elige un color para probarlo',family:'Cromática',preview:'Taller de transmutación',laboratory:'Laboratorio',artCaption:'La misma materia. Una nueva esencia.',roles:'Cada tono tiene un papel.',rolesbody:'De las superficies al texto, una jerarquía construida con la misma familia de color.',copy:'Copiar',copied:'Color copiado',failed:'No se pudo copiar',export:'Descargar CSS',principle:'Discreta por naturaleza.',principlebody:'El color acompaña al contenido. Superficies cercanas, contraste deliberado y acentos contenidos dan unidad a la interfaz.',applications:'Del sistema al detalle.',applicationsbody:'Conoce los proyectos del ecosistema MonoYou.',cursor:'Cursores',folder:'Carpetas',guide:'Entiende el sistema.',guidebody:'Una introducción a los roles de color de las nuevas paletas.',surface:'Superficies',surfacebody:'Surface 0 forma el fondo principal. Base e Island crean regiones más profundas; Surface 1 y 2 organizan las capas.',text:'Texto y jerarquía',textbody:'Text y Subtext distinguen el contenido principal de la información de apoyo. Comprueba el contraste en cada aplicación.',accent:'Acentos',accentbody:'Accent identifica selecciones y controles sin dominar la interfaz. Las muestras de la rueda representan matices, no el token Accent.',footer:'Un sistema de color. Muchas formas de sentirse en casa.',prototype:'Prototipo de navegación',back:'Volver a las paletas',selected:'Seleccionada',language:'Idioma'},
};
const titleCase=(s:string)=>s[0].toUpperCase()+s.slice(1);
type Page='palettes'|'apps'|'docs'|'about';
const pageFromLocation=():Page=>location.hash==='#about'?'about':location.hash==='#docs'?'docs':location.hash==='#apps'?'apps':'palettes';
const pageOrder:Record<Page,number>={palettes:0,apps:1,docs:2,about:3};
function App(){
 const [lang,setLang]=useState<Language>(()=>{const stored=readPreference('language');return stored==='en'||stored==='es'||stored==='pt-BR'?stored:detectLanguage(navigator.languages)});
 const [mode,setMode]=useState<Mode>(initialMode);
 const [sigilMode,setSigilMode]=useState<Mode>(initialMode);
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){setSigilMode(mode);return}
  const timer=window.setTimeout(()=>setSigilMode(mode),1200);
  return()=>window.clearTimeout(timer);
 },[mode]);
 const radialPalette=useRef(false);
 const paletteTransition=useRef<{skipTransition:()=>void}|null>(null);
 const [rotation,setRotation]=useState(0);
 const [journey,setJourney]=useState<{mode:Mode;fromMode:Mode;id:number}|null>(null);
 const journeyId=useRef(0);
 const [automatic,setAutomatic]=useState(!readPreference('mode')&&!readPreference('palette')&&!new URLSearchParams(location.search).has('palette'));
 const [selected,setSelected]=useState(()=>{const id=new URLSearchParams(location.search).get('palette')||readPreference('palette');return id&&palettes.luna[id]?id:initialTime.palette});
 const finishJourney=useCallback(()=>setJourney(current=>current?.id===journey?.id?null:current),[journey?.id]);
 const [page,setPage]=useState<Page>(pageFromLocation);
 const pageRef=useRef(page);
 const pageMotionId=useRef(0);
 const pageMotionTimer=useRef<number|undefined>(undefined);
 const [pageMotion,setPageMotion]=useState<{from:Page;to:Page;direction:'forward'|'backward';id:number}|null>(null);
 const [toast,setToast]=useState('');
 const t=copy[lang],p=palettes[mode][selected],family=families.find(f=>f[0]===selected)!;
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 useLayoutEffect(()=>{
  const root=document.documentElement;
  root.dataset.mode=mode;
  const tokens=Object.entries({...p.colors,...Object.fromEntries(Object.entries(p.grayscale).map(([key,value])=>['grayscale-'+key,value]))});
  const rgb=(value:string):number[]=>{if(value.startsWith('#')){const hex=value.slice(1);return [0,2,4].map(i=>parseInt(hex.slice(i,i+2),16))}return (value.match(/[\d.]+/g)??[]).slice(0,3).map(Number)};
  const previous=tokens.map(([key])=>rgb(root.style.getPropertyValue('--'+key).trim()));
  const targets=tokens.map(([,value])=>rgb(value));
  const instant=radialPalette.current||previous.some(v=>v.length!==3)||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=performance.now();let frame=0;
  const paint=(now:number)=>{
   const progress=instant?1:Math.min(1,(now-start)/2400);
   const mix=progress*progress*(3-2*progress);
   tokens.forEach(([key,value],i)=>root.style.setProperty('--'+key,progress===1?value:`rgb(${targets[i].map((v,c)=>Math.round(previous[i][c]+(v-previous[i][c])*mix)).join(',')})`));
   if(progress<1)frame=requestAnimationFrame(paint);
  };
  paint(start);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',p.colors.surface0);
  return()=>cancelAnimationFrame(frame);
 },[mode,p]);
 useEffect(()=>{
  const fn=()=>{
   const next=pageFromLocation(),previous=pageRef.current;
   if(next===previous)return;
   const id=++pageMotionId.current;
   pageRef.current=next;
   setPage(next);
   window.clearTimeout(pageMotionTimer.current);
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPageMotion(null);return}
   setPageMotion({from:previous,to:next,direction:pageOrder[next]>pageOrder[previous]?'forward':'backward',id});
   pageMotionTimer.current=window.setTimeout(()=>setPageMotion(current=>current?.id===id?null:current),820);
  };
  addEventListener('hashchange',fn);
  return()=>{removeEventListener('hashchange',fn);window.clearTimeout(pageMotionTimer.current)};
 },[]);
 useEffect(()=>{if(toast){const id=setTimeout(()=>setToast(''),2200);return()=>clearTimeout(id)}},[toast]);
 function choosePalette(id:string){
  if(id===selected)return;
  const apply=()=>{setSelected(id);setRotation(r=>r+40);savePreference('palette',id);setAutomatic(false);const u=new URL(location.href);u.searchParams.set('palette',id);history.replaceState(null,'',u)};
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return}
  paletteTransition.current?.skipTransition();
  const wheel=document.querySelector('.wheel')?.getBoundingClientRect();
  const x=wheel?wheel.left+wheel.width/2:innerWidth/2;
  const y=wheel?wheel.top+wheel.height/2:innerHeight/2;
  const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.documentElement.classList.add('palette-ripple');
  const transition=document.startViewTransition(()=>{
   radialPalette.current=true;
   try{flushSync(apply)}finally{radialPalette.current=false}
  });
  paletteTransition.current=transition;
  void transition.ready.then(()=>{
   document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]},{duration:1150,easing:'cubic-bezier(.2,.65,.25,1)',fill:'both',pseudoElement:'::view-transition-new(root)'});
  }).catch(()=>{});
  void transition.finished.finally(()=>{
   if(paletteTransition.current===transition){paletteTransition.current=null;document.documentElement.classList.remove('palette-ripple')}
  }).catch(()=>{});
 }

 function changeMode(next:Mode,remember=true){
  if(next===mode)return;
  if(remember){savePreference('mode',next);setAutomatic(false);}
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){journeyId.current+=1;setJourney({mode:next,fromMode:mode,id:journeyId.current})}
  setMode(next);
 }
 function resetAutomatic(){const defaults=timeDefaults();savePreference('mode',null);savePreference('palette',null);if(defaults.mode!==mode)changeMode(defaults.mode,false);setSelected(defaults.palette);setAutomatic(true);const u=new URL(location.href);u.searchParams.delete('palette');history.replaceState(null,'',u);setRotation(r=>r+40)}
 async function copyColor(v:string){try{await navigator.clipboard.writeText(v);setToast(t.copied+' · '+v)}catch{setToast(t.failed)}}
 function download(){const css=':root {\n'+Object.entries({...p.colors,...p.grayscale}).map(([k,v])=>`  --${k}: ${v};`).join('\n')+'\n}\n';const url=URL.createObjectURL(new Blob([css],{type:'text/css'}));const a=document.createElement('a');a.href=url;a.download=`monoyou-${mode}-${selected}.css`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function renderPage(target:Page):React.ReactNode {
  if(target==='palettes')return <><section className="intro"><div><p className="eyebrow"><span/> {t.tag}</p><h1>{t.title}</h1></div><div className="intro-aside"><p className="intro-copy">{t.intro}</p></div></section>
   <section className="explorer" aria-label={t.explore}><div className="wheel-panel"><div className="wheel"><AlchemyRing rotation={rotation}/><div className="orbit"/><div className="orbit inner"/><div className="wheel-center"><button className="center-sigil" onClick={resetAutomatic} aria-pressed={automatic} aria-label={lang==='pt-BR'?'Sincronizar com o horário local':'Sync with local time'} title={lang==='pt-BR'?'Sincronizar com o horário local':'Sync with local time'}><span className="center-sigil-icon"><Celestial mode={sigilMode}/></span></button><span>{titleCase(mode)} / {t.family}</span><h2>{titleCase(selected)}</h2><span>{family[1]}° <i/> 40°</span></div>{families.map(([id,hue,color])=>{const angle=(-25-hue+25)*Math.PI/180;return <button key={id} className={'planet '+(selected===id?'selected':'')} style={{'--swatch':color,left:`${50+39*Math.cos(angle)}%`,top:`${50+39*Math.sin(angle)}%`} as CSSProperties} onClick={()=>choosePalette(id)} aria-pressed={selected===id} aria-label={titleCase(id)}><span className="orb"/><span className="planet-label">{titleCase(id)}</span></button>})}</div><p className="wheel-hint">{t.hint}</p></div>
   <div className="context"><Laboratory palette={selected} mode={mode} lang={lang} rotation={rotation}/><p className="preview-caption">{t.artCaption}</p></div></section>
   <section className="roles"><div className="section-heading"><div><h2>{t.roles}</h2><p>{t.rolesbody}</p></div><button className="outline-button" onClick={download}>↓ {t.export}</button></div><div className="swatches">{['island2','base','surface0','surface1','surface2','accent','subtext','text'].map(role=><button className="swatch" key={role} onClick={()=>copyColor(p.colors[role])} aria-label={`${t.copy} ${role} ${p.colors[role]}`}><span style={{background:`var(--${role})`}}/><strong>{role}</strong><small>{p.colors[role]}</small></button>)}</div></section>
   <section className="philosophy"><div className="tonal-art" aria-hidden="true">{Object.values(p.grayscale).map(v=><span key={v} style={{background:v}}/>)}</div><div><h2>{t.principle}</h2><p>{t.principlebody}</p><a className="text-link" href="#docs">{t.docs} ↗</a></div></section></>;
  if(target==='about')return <section className="subpage about-page"><p className="eyebrow">MonoYou / {t.about}</p><h1>{t.aboutTitle}</h1><p>{t.aboutBody}</p><div className="about-copy"><p>{t.aboutPhilosophy}</p><p>{t.aboutArt}</p></div><a className="text-link" href="#apps">{t.apps} ↗</a></section>;
  if(target==='docs')return <section className="subpage"><p className="eyebrow">MonoYou / {t.docs}</p><h1>{t.guide}</h1><p>{t.guidebody}</p><div className="doc-sections">{[[t.surface,t.surfacebody],[t.text,t.textbody],[t.accent,t.accentbody]].map(([a,b])=><article key={a}><h2>{a}</h2><p>{b}</p></article>)}</div><a className="text-link" href="#palettes">{t.back} ↗</a></section>;
  return <section className="subpage"><p className="eyebrow">MonoYou / {t.apps}</p><h1>{t.applications}</h1><p>{t.applicationsbody}</p><div className="application-grid">{[['↖',t.cursor,'monoyou-cursors'],['▰',t.folder,'monoyou-folders']].map(([symbol,name,repo])=><a key={repo} href={'https://github.com/edwardzerov2/'+repo} target="_blank" rel="noreferrer"><span className="app-art">{symbol}</span><h2>MonoYou {name}</h2><span>GitHub ↗</span></a>)}</div></section>;
 }
 return <div className="site-shell"><Sky mode={mode} journeying={journey!==null} journeyFromMode={journey?.fromMode}/>{journey&&<CelestialJourney key={journey.id} fromMode={journey.fromMode} mode={journey.mode} onComplete={finishJourney}/>}<a className="skip" href="#main">{t.explore}</a><header><a className="brand" href="#palettes"><span className="logo">m</span>monoyou</a><nav aria-label="Menu">{(['palettes','apps','docs','about'] as const).map(x=><a key={x} href={'#'+x} aria-current={page===x?'page':undefined}>{t[x]}</a>)}</nav><div className="header-tools"><div className="mode-picker" role="group" aria-label={lang==='pt-BR'?'Aparência':'Appearance'}>{(['helius','luna'] as const).map(m=><button key={m} aria-label={titleCase(m)} aria-pressed={mode===m} onClick={()=>changeMode(m)}><Celestial mode={m}/><span>{titleCase(m)}</span></button>)}</div><LanguagePicker value={lang} label={t.language} onChange={value=>{setLang(value);savePreference('language',value)}}/></div></header>
 <main id="main" className={pageMotion ? 'page-changing' : ''}>
  {pageMotion && <div key={`out-${pageMotion.id}`} className="page-layer page-layer--leaving" data-direction={pageMotion.direction} aria-hidden="true" inert>{renderPage(pageMotion.from)}</div>}
  <div key={`in-${page}`} className={`page-layer${pageMotion ? ' page-layer--entering' : ''}`} data-direction={pageMotion?.direction}>{renderPage(page)}</div>
 </main><div className={'toast '+(toast?'visible':'')} role="status">{toast}</div></div>;
}
createRoot(document.getElementById('root')!).render(<App/>);
