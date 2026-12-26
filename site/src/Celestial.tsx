import type {Mode} from './preferences';
export function Celestial({mode}:{mode:Mode}) {
 return <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
 {mode==='helius'?<><circle cx="40" cy="40" r="18"/><circle cx="40" cy="40" r="14"/>{Array.from({length:12},(_,i)=><path key={i} d="M40 8V17 M38 12L40 8L42 12" transform={`rotate(${i*30} 40 40)`}/>)}<circle cx="40" cy="40" r="3"/></>:<g transform="translate(-8 -8) scale(1.2)"><path d="M50 12A29 29 0 1 0 61 59A30 30 0 0 1 50 12Z"/><path d="M44 18A25 25 0 0 0 54 61"/><path d="M60 20V32 M54 26H66 M57 23L63 29 M63 23L57 29"/><circle cx="66" cy="43" r="1.5"/></g>}
 </svg>;
}
export function AlchemyRing({rotation}:{rotation:number}) {
 return <div className="alchemy-geometry" style={{transform:`rotate(${rotation}deg)`}} aria-hidden="true"><svg viewBox="0 0 400 400" fill="none" stroke="currentColor"><circle cx="200" cy="200" r="180"/><circle cx="200" cy="200" r="173"/>{Array.from({length:72},(_,i)=><path key={i} d={`M200 20V${i%8===0?32:25}`} transform={`rotate(${i*5} 200 200)`}/>)}<path className="inner-triangle" d="M200 87L298 256H102Z M200 313L102 144H298Z"/><circle cx="200" cy="200" r="113"/></svg></div>;
}
