import {useEffect,useRef,useState} from 'react';
export function LanguagePicker({value,label,onChange}:{value:'pt-BR'|'en'|'es';label:string;onChange:(value:'pt-BR'|'en'|'es')=>void}){
 const [open,setOpen]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false)};
  document.addEventListener('pointerdown',outside);
  return()=>document.removeEventListener('pointerdown',outside);
 },[]);
 useEffect(()=>{if(open)root.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()},[open]);
 return <div className="language-picker" ref={root} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}} onKeyDown={event=>{
  if(event.key==='Escape'){setOpen(false);trigger.current?.focus();event.preventDefault()}
  if(open&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
   const options=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('.language-options button'));
   const current=options.indexOf(document.activeElement as HTMLButtonElement);
   const index=event.key==='Home'?0:event.key==='End'?options.length-1:(current+(event.key==='ArrowDown'?1:-1)+options.length)%options.length;
   options[index]?.focus();event.preventDefault();
  }
 }}>
 <button className="language-trigger" ref={trigger} aria-label={label} aria-expanded={open} aria-controls="language-options" onClick={()=>setOpen(v=>!v)}>{value==='pt-BR'?'Português':value==='es'?'Español':'English'} <span aria-hidden="true">⌄</span></button>
 {open&&<div id="language-options" className="language-options" role="group" aria-label={label}>{(['pt-BR','en','es'] as const).map(language=><button key={language} lang={language} aria-pressed={value===language} onClick={()=>{onChange(language);setOpen(false);trigger.current?.focus()}}>{language==='pt-BR'?'Português':language==='es'?'Español':'English'}<span aria-hidden="true">{value===language?'✓':''}</span></button>)}</div>}
 </div>;
}
