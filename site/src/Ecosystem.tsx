import {useId,useRef,useState} from 'react';
import type {Language} from './preferences';
import './ecosystem.css';

const categories=['shells','terminals','browsers','cli','media','games','editors','customization','websites'] as const;
type Category=typeof categories[number];
type Filter='all'|Category;
type Localized=Record<Language,string>;
const words=(pt:string,en:string,es:string):Localized=>({'pt-BR':pt,en,es});
const root='https://github.com/edwardzerov2/';
const themes=(app:string)=>root+'monoyou-themes/tree/main/apps/'+app;
type Entry={
  id:string;name:string;category:Category;description:Localized;aliases?:string;
  url?:string;awaitingFiles?:boolean;symbol?:'cursor'|'folder';
};
const entries:readonly Entry[]=[
  {id:'gnome',name:'GNOME',category:'shells',description:words('Tema para GNOME Shell, GTK 3 e GTK 4.','Theme for GNOME Shell, GTK 3 and GTK 4.','Tema para GNOME Shell, GTK 3 y GTK 4.'),aliases:'gtk libadwaita desktop',url:root+'monoyou-gnome'},
  {id:'plasma',name:'KDE Plasma',category:'shells',description:words('Plasma Style e esquemas de cores para o KDE Plasma.','Plasma Style and color schemes for KDE Plasma.','Plasma Style y esquemas de color para KDE Plasma.'),aliases:'kde desktop',url:root+'monoyou-plasma'},
  {id:'konsole',name:'Konsole',category:'terminals',description:words('Esquemas de cores para o terminal do KDE.','Color schemes for the KDE terminal.','Esquemas de color para el terminal de KDE.'),aliases:'kde terminal',url:themes('terminals/konsole')},
  {id:'alacritty',name:'Alacritty',category:'terminals',description:words('Paletas para o terminal Alacritty.','Palettes for the Alacritty terminal.','Paletas para el terminal Alacritty.'),aliases:'alacrity alacrityy terminal',url:themes('terminals/alacritty')},
  {id:'ghostty',name:'Ghostty',category:'terminals',description:words('Paletas para o terminal Ghostty.','Palettes for the Ghostty terminal.','Paletas para el terminal Ghostty.'),aliases:'terminal',url:themes('terminals/ghostty')},
  {id:'kitty',name:'Kitty',category:'terminals',description:words('Esquemas de cores para o Kitty.','Color schemes for Kitty.','Esquemas de color para Kitty.'),aliases:'terminal',url:themes('terminals/kitty')},
  {id:'foot',name:'Foot',category:'terminals',description:words('Tema para o terminal Foot, no Wayland.','Theme for the Foot terminal on Wayland.','Tema para el terminal Foot en Wayland.'),aliases:'terminal wayland',url:themes('terminals/foot')},
  {id:'firefox',name:'Firefox',category:'browsers',description:words('Tema para a interface do navegador Firefox.','Theme for the Firefox browser interface.','Tema para la interfaz del navegador Firefox.'),aliases:'mozilla web browser navegador',url:themes('browsers/firefox')},
  {id:'btop',name:'btop',category:'cli',description:words('Cores para o monitor de recursos do sistema.','Colors for the system resource monitor.','Colores para el monitor de recursos del sistema.'),aliases:'btop++ terminal monitor cpu ram cli',url:themes('cli/btop')},
  {id:'obs',name:'OBS Studio',category:'media',description:words('Tema para a interface de gravação e transmissão.','Theme for the recording and streaming interface.','Tema para la interfaz de grabación y transmisión.'),aliases:'obs studio streaming video broadcast',url:themes('media/obs-studio')},
  {id:'heroic',name:'Heroic Games Launcher',category:'games',description:words('Tema para o launcher de jogos Heroic.','Theme for the Heroic games launcher.','Tema para el lanzador de juegos Heroic.'),aliases:'heroic launcher games epic gog jogos',url:themes('games/heroic'),awaitingFiles:true},
  {id:'kate',name:'Kate / KWrite',category:'editors',description:words('Esquemas de cores para os editores de texto do KDE.','Color schemes for the KDE text editors.','Esquemas de color para los editores de texto de KDE.'),aliases:'kate kwrite kde code editor',url:themes('editors/kate-kwrite')},
  {id:'zed',name:'Zed',category:'editors',description:words('Tema para o editor de código Zed.','Theme for the Zed code editor.','Tema para el editor de código Zed.'),aliases:'zed code editor',url:themes('editors/zed'),awaitingFiles:true},
  {id:'cursors',name:'MonoYou Cursors',category:'customization',description:words('Temas de cursores para o desktop.','Desktop cursor themes.','Temas de cursores para el escritorio.'),aliases:'cursores cursor ponteiro mouse pointer xcursor',url:root+'monoyou-cursors',symbol:'cursor'},
  {id:'folders',name:'MonoYou Folders',category:'customization',description:words('Ícones de pastas baseados no Papirus.','Papirus-based folder icons.','Iconos de carpetas basados en Papirus.'),aliases:'pastas pasta folder carpetas icons icones papirus',url:root+'monoyou-folders',symbol:'folder'},
];
const categoryNames:Record<Filter,Localized>={
  all:words('Todos','All','Todos'),
  shells:words('Shells','Shells','Shells'),
  terminals:words('Terminais','Terminals','Terminales'),
  browsers:words('Navegadores','Browsers','Navegadores'),
  cli:words('CLI','CLI','CLI'),
  media:words('Multimídia','Multimedia','Multimedia'),
  games:words('Launchers de jogos','Game launchers','Lanzadores de juegos'),
  editors:words('Editores','Editors','Editores'),
  customization:words('Personalização','Customization','Personalización'),
  websites:words('Sites','Websites','Sitios web'),
};
const copy={
 'pt-BR':{
  search:'Buscar temas',placeholder:'Nome do aplicativo ou tipo de tema…',clear:'Limpar busca',filters:'Categorias',
  singular:'tema',plural:'temas',empty:'Nenhum tema encontrado.',emptyBody:'Tente outro nome ou categoria.',
  siteEmpty:'Nenhum tema para sites listado por enquanto.',reset:'Limpar filtros',
  repository:'GitHub',notLinked:'Link ainda não disponível',awaiting:'Aguardando arquivos',
  versionNote:'Alguns temas ainda usam as paletas anteriores. Consulte o repositório para conferir a versão disponível.',
 },
 en:{
  search:'Search themes',placeholder:'Application name or theme type…',clear:'Clear search',filters:'Categories',
  singular:'theme',plural:'themes',empty:'No themes found.',emptyBody:'Try another name or category.',
  siteEmpty:'No website themes listed yet.',reset:'Clear filters',
  repository:'GitHub',notLinked:'Link not available yet',awaiting:'Awaiting theme files',
  versionNote:'Some themes still use the previous palettes. Check the repository for the available version.',
 },
 es:{
  search:'Buscar temas',placeholder:'Nombre de la aplicación o tipo de tema…',clear:'Borrar búsqueda',filters:'Categorías',
  singular:'tema',plural:'temas',empty:'No se encontraron temas.',emptyBody:'Prueba con otro nombre o categoría.',
  siteEmpty:'Aún no hay temas para sitios web en el catálogo.',reset:'Limpiar filtros',
  repository:'GitHub',notLinked:'Enlace aún no disponible',awaiting:'Archivos pendientes',
  versionNote:'Algunos temas todavía usan las paletas anteriores. Consulta el repositorio para conocer la versión disponible.',
 },
};
const normalized=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

type IconKind=Category|'cursor'|'folder';
function CategoryIcon({kind}:{kind:IconKind}) {
  const drawings:Record<IconKind,React.ReactNode>={
    shells:<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M3 8h18"/></>,
    terminals:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
    browsers:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-3 3-4 6-4 9s1 6 4 9m0-18c3 3 4 6 4 9s-1 6-4 9"/></>,
    cli:<><path d="M4 20V9m5 11V4m5 16v-7m5 7V7M2 20h20"/></>,
    media:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></>,
    games:<><path d="M7 8h10c2 0 3 1 4 4l1 5c0 2-2 3-4 1l-3-3H9l-3 3c-2 2-4 1-4-1l1-5c1-3 2-4 4-4Z"/><path d="M7 10v5m-2.5-2.5h5m5.5-1h.1m2 2h.1"/></>,
    editors:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
    customization:<><path d="M12 2v20M2 12h20m-17-7 14 14M19 5 5 19"/><circle cx="12" cy="12" r="3"/></>,
    websites:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18m-13 4-3 3 3 3m8-6 3 3-3 3"/></>,
    cursor:<path d="m5 3 13 11-7 1-3 6z"/>,
    folder:<path d="M3 6h6l2 2h10v12H3z"/>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[kind]}</svg>;
}

export function Ecosystem({lang,title,intro,label}:{lang:Language;title:string;intro:string;label:string}) {
  const t=copy[lang];
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState<Filter>('all');
  const input=useRef<HTMLInputElement>(null);
  const inputId=useId();
  const tokens=normalized(query).split(/\s+/).filter(Boolean);
  const matching=entries.filter(entry=>{
    const haystack=normalized([
      entry.name,entry.id,entry.aliases??'',
      ...Object.values(categoryNames[entry.category]),
      ...Object.values(entry.description),
    ].join(' '));
    return tokens.every(token=>haystack.includes(token));
  });
  const results=matching.filter(entry=>category==='all'||entry.category===category);
  const reset=()=>{setQuery('');setCategory('all');input.current?.focus()};
  return <section className="subpage ecosystem-page">
    <div className="ecosystem-heading">
      <p className="eyebrow">MonoYou / {label}</p>
      <h1>{title}</h1>
      <p>{intro}</p>
    </div>
    <div className="ecosystem-controls">
      <label htmlFor={inputId} className="ecosystem-search-label">{t.search}</label>
      <div className="ecosystem-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4 4" strokeLinecap="round"/></svg>
        <input ref={input} id={inputId} type="search" placeholder={t.placeholder} value={query} onChange={event=>setQuery(event.target.value)}/>
        {query&&<button type="button" onClick={()=>{setQuery('');input.current?.focus()}} aria-label={t.clear} title={t.clear}>×</button>}
      </div>
      <div className="ecosystem-filters" role="group" aria-label={t.filters}>
        {(['all',...categories] as const).map(id=>{
          const count=id==='all'?matching.length:matching.filter(entry=>entry.category===id).length;
          return <button className="ecosystem-filter" type="button" key={id} aria-pressed={category===id} onClick={()=>setCategory(id)}>
            {categoryNames[id][lang]} <span>{count}</span>
          </button>;
        })}
      </div>
    </div>

    <div className="ecosystem-result-bar" role="status">{results.length} {results.length===1?t.singular:t.plural}{category!=='all'? ` · ${categoryNames[category][lang]}`:''}</div>
    {results.length===0?<div className="ecosystem-empty">
      <h2>{category==='websites'&&!query.trim()?t.siteEmpty:t.empty}</h2>
      {category!=='websites'||query.trim()?<p>{t.emptyBody}</p>:null}
      <button className="outline-button" type="button" onClick={reset}>{t.reset}</button>
    </div>:<div className="ecosystem-grid">
      {results.map(entry=><article className="ecosystem-card" key={entry.id} data-category={entry.category}>
        <div className="ecosystem-card-header">
          <span className="ecosystem-icon"><CategoryIcon kind={entry.symbol??entry.category}/></span>
          <div><span className="ecosystem-category">{categoryNames[entry.category][lang]}</span>
            <h2>{entry.name}</h2></div>
        </div>
        <p>{entry.description[lang]}</p>
        <div className="ecosystem-card-footer">
          {entry.url?<a className="ecosystem-repository" href={entry.url} target="_blank" rel="noreferrer">{t.repository} <span aria-hidden="true">↗</span></a>:<span className="ecosystem-pending">{t.notLinked}</span>}
          {entry.awaitingFiles&&<span className="ecosystem-pending">{t.awaiting}</span>}
        </div>
      </article>)}
    </div>}
    <p className="ecosystem-note">{t.versionNote}</p>
  </section>;
}
