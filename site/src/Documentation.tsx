import type {Language, Mode} from './preferences';
import './documentation.css';

const groups = [
  {id:'text', keys:['accent','text','subtext']},
  {id:'overlays', keys:['overlay2','overlay1','overlay0']},
  {id:'surfaces', keys:['surface2','surface1','surface0']},
  {id:'islands', keys:['base','island1','island2']},
  {id:'grayscale', keys:['step1','step2','step3','step4','step5','step6']},
] as const;
type Group = typeof groups[number]['id'];
type Key = typeof groups[number]['keys'][number];

type GuideCopy = {
  docs:string; title:string; intro:string; palette:string; light:string; dark:string;
  anatomy:string; anatomyBody:string; example:string; content:string; support:string;
  available:string; unavailable:string; exampleNote:string; wheelNote:string;
  copy:string; back:string; groupTitles:Record<Group,string>;
  groupNotes:Record<Group,string>; roles:Record<Key,string>;
};
const guideCopy:Record<Language,GuideCopy> = {
  'pt-BR': {
    docs:'Documentação', title:'Como usar cada cor.',
    intro:'Todas as paletas seguem a mesma estrutura de 18 chaves. Escolha uma família de cores para consultar os valores HEX e entender a função de cada uma.',
    palette:'Paleta', light:'modo claro', dark:'modo escuro',
    anatomy:'As cores na prática',
    anatomyBody:'A base é o fundo da janela. As ilhas são usadas em botões e caixas. As superfícies e sobreposições ajudam a organizar os diferentes níveis da interface.',
    example:'Janela de exemplo', content:'Conteúdo principal', support:'Informações complementares',
    available:'Disponível', unavailable:'Indisponível',
    exampleNote:'Use também um texto ou ícone para indicar que um elemento está indisponível, sem depender apenas da cor.',
    wheelNote:'As cores do seletor representam as famílias de cores. O valor de accent pode ser diferente de uma variante para outra.',
    copy:'Copiar', back:'Voltar às paletas',
    groupTitles:{text:'Textos e destaques',overlays:'Sobreposições',surfaces:'Superfícies',islands:'Base e ilhas',grayscale:'Escala de cinza'},
    groupNotes:{
      text:'Cores usadas para destacar elementos e organizar os textos.',
      overlays:'Três níveis de sobreposição, do maior para o menor contraste.',
      surfaces:'Três níveis de superfície para separar as camadas da interface.',
      islands:'O fundo da janela, de botões e de caixas.',
      grayscale:'Seis tons de contraste crescente em relação à base.',
    },
    roles:{
      accent:'Cor de destaque.', text:'Cor do texto principal.', subtext:'Cor de textos secundários e descrições.',
      overlay2:'Sobreposição de maior contraste.', overlay1:'Sobreposição de contraste intermediário.', overlay0:'Sobreposição de menor contraste.',
      surface2:'Superfície de maior contraste.', surface1:'Superfície de contraste intermediário.', surface0:'Superfície de menor contraste.',
      base:'Fundo principal da janela.', island1:'Fundo de botões e caixas.', island2:'Fundo de elementos desabilitados ou indisponíveis.',
      step1:'Menor contraste.', step2:'Contraste baixo.', step3:'Contraste médio-baixo.', step4:'Contraste médio-alto.', step5:'Contraste alto.', step6:'Maior contraste.',
    },
  },
  en: {
    docs:'Documentation',title:'Every shade has a role.',
    intro:'The same 18 keys organize every MonoYou palette. Explore their roles and try the values in your chosen color family.',
    palette:'Palette',light:'light mode',dark:'dark mode',
    anatomy:'The anatomy of an interface',
    anatomyBody:'The base sets the background; islands organize controls and boxed sections. Surfaces and overlays create levels of contrast within the same color family.',
    example:'Example window',content:'Primary content',support:'Supporting information',
    available:'Available',unavailable:'Unavailable',
    exampleNote:'An unavailable control has an explicit state label as well as a different background.',
    wheelNote:'The chromatic wheel identifies color families; its samples are not the accent token values.',
    copy:'Copy',back:'Back to palettes',
    groupTitles:{text:'Text and accents',overlays:'Overlays',surfaces:'Surfaces',islands:'Base and islands',grayscale:'Grayscale'},
    groupNotes:{
      text:'Highlights and content hierarchy.',
      overlays:'Overlay levels, from the strongest contrast to the most subtle.',
      surfaces:'Layered surfaces with different levels of contrast.',
      islands:'The main background and the elements within the window.',
      grayscale:'Six tones of increasing contrast against base.',
    },
    roles:{
      accent:'Visual highlights.',text:'Primary text.',subtext:'Secondary and supporting text.',
      overlay2:'Highest-contrast overlay.',overlay1:'Intermediate overlay.',overlay0:'Most subtle overlay.',
      surface2:'Highest-contrast layered surface.',surface1:'Intermediate layered surface.',surface0:'Most subtle layered surface.',
      base:'Main window background.',island1:'Buttons and boxed sections.',island2:'Visually distinguishes disabled or unavailable elements.',
      step1:'Lowest contrast.',step2:'Low contrast.',step3:'Medium-low contrast.',step4:'Medium-high contrast.',step5:'High contrast.',step6:'Highest contrast.',
    },
  },
  es: {
    docs:'Documentación',title:'Cada tono tiene un papel.',
    intro:'Las mismas 18 claves organizan todas las paletas MonoYou. Conoce sus funciones y prueba los valores de la familia de colores elegida.',
    palette:'Paleta',light:'modo claro',dark:'modo oscuro',
    anatomy:'La anatomía de una interfaz',
    anatomyBody:'La base define el fondo; las islas organizan los controles y recuadros. Las superficies y superposiciones crean niveles de contraste dentro de la misma familia de colores.',
    example:'Ventana de ejemplo',content:'Contenido principal',support:'Información de apoyo',
    available:'Disponible',unavailable:'No disponible',
    exampleNote:'Un control no disponible tiene una etiqueta de estado explícita, además de un fondo diferente.',
    wheelNote:'La rueda cromática identifica las familias de colores; sus muestras no son los valores del token accent.',
    copy:'Copiar',back:'Volver a las paletas',
    groupTitles:{text:'Textos y destacados',overlays:'Superposiciones',surfaces:'Superficies',islands:'Base e islas',grayscale:'Escala de grises'},
    groupNotes:{
      text:'Destacados y jerarquía del contenido.',
      overlays:'Niveles de superposición, del mayor contraste al más sutil.',
      surfaces:'Superficies en capas con distintos niveles de contraste.',
      islands:'El fondo principal y los elementos dentro de la ventana.',
      grayscale:'Seis tonos de contraste creciente respecto a base.',
    },
    roles:{
      accent:'Destacados visuales.',text:'Texto principal.',subtext:'Textos secundarios y de apoyo.',
      overlay2:'Superposición de mayor contraste.',overlay1:'Superposición intermedia.',overlay0:'Superposición más sutil.',
      surface2:'Superficie de mayor contraste.',surface1:'Superficie intermedia.',surface0:'Superficie más sutil.',
      base:'Fondo principal de la ventana.',island1:'Botones y secciones en recuadros.',island2:'Distingue visualmente los elementos deshabilitados o no disponibles.',
      step1:'Menor contraste.',step2:'Contraste bajo.',step3:'Contraste medio-bajo.',step4:'Contraste medio-alto.',step5:'Contraste alto.',step6:'Mayor contraste.',
    },
  },
};

type Props = {
  lang:Language; mode:Mode; selected:string; families:readonly {id:string;color:string}[];
  palette:{colors:Record<string,string>;grayscale:Record<string,string>};
  onSelect:(id:string)=>void; onCopy:(hex:string)=>void;
};
const titleCase=(value:string)=>value[0].toUpperCase()+value.slice(1);
const treeNodes = [
  ['cobalt',92,22],
  ['slate',24,46], ['amethyst',160,46],
  ['lagoon',24,92], ['rose',160,92],
  ['crimson',92,92],
  ['pine',24,138], ['copper',160,138],
  ['amber',92,162],
] as const;

export function Documentation({lang,mode,selected,families,palette,onSelect,onCopy}:Props) {
  const t=guideCopy[lang];
  const tokens={...palette.colors,...palette.grayscale};
  return <section className="subpage token-guide">
    <div className="guide-heading">
      <div>
        <p className="eyebrow">MonoYou / {t.docs}</p>
        <h1>{t.title}</h1>
        <p className="guide-intro">{t.intro}</p>
      </div>
      <div className="guide-picker">
        <div className="guide-tree" role="group" aria-label={t.palette}>
          <svg className="guide-tree-lines" viewBox="0 0 184 184" aria-hidden="true" focusable="false">
            <path d="M92 22 24 46 24 92 24 138 92 162 160 138 160 92 160 46 Z
              M92 22V162 M24 46H160 M24 92H160 M24 138H160
              M24 46 92 92 160 46 M24 138 92 92 160 138"/>
          </svg>
          {treeNodes.map(([id,x,y])=>{
            const color=families.find(f=>f.id===id)?.color;
            if(!color)return null;
            return <button key={id} type="button" className="guide-tree-node" style={{left:x,top:y}}
              onClick={()=>onSelect(id)} aria-label={titleCase(id)} aria-pressed={selected===id} title={titleCase(id)}>
              <span style={{background:color}} aria-hidden="true"/>
            </button>;
          })}
        </div>
        <div className="guide-picker-caption">
          <span>{t.palette}</span>
          <strong aria-live="polite">{titleCase(selected)}</strong>
          <small>{titleCase(mode)} · {mode==='helius'?t.light:t.dark}</small>
        </div>
      </div>
    </div>

    <section className="guide-anatomy">
      <div className="guide-anatomy-copy">
        <p className="eyebrow">Helius / Luna</p>
        <h2>{t.anatomy}</h2>
        <p>{t.anatomyBody}</p>
        <p className="guide-note">{t.exampleNote}</p>
      </div>
      <div className="guide-window">
        <div className="guide-window-bar">
          <div className="guide-window-dots" aria-hidden="true"><i/><i/><i/></div>
          <span>{t.example}</span><code>base</code>
        </div>
        <div className="guide-window-body">
          <div className="guide-window-island">
            <div className="guide-window-label"><span className="guide-accent-dot"/><code>accent</code><code className="guide-island-label">island1</code></div>
            <strong>{t.content}</strong><code className="guide-text-label">text</code>
            <p>{t.support} <code>subtext</code></p>
            <div className="guide-window-controls">
              <span className="guide-demo-control">{t.available}<code>island1</code></span>
              <span className="guide-demo-control guide-demo-disabled">{t.unavailable}<code>island2</code></span>
            </div>
          </div>
          <div className="guide-window-layers">
            {(['surface0','surface1','surface2'] as const).map(key=><span key={key} style={{background:`var(--${key})`}}><code>{key}</code></span>)}
          </div>
          <div className="guide-window-overlays">
            {(['overlay0','overlay1','overlay2'] as const).map(key=><span key={key}><i style={{background:`var(--${key})`}}/><code>{key}</code></span>)}
          </div>
        </div>
      </div>
    </section>

    <div className="guide-groups">
      {groups.map((group,index)=><section className="guide-group" key={group.id}>
        <div className="guide-group-heading">
          <span className="guide-number">{String(index+1).padStart(2,'0')}</span>
          <div><h2>{t.groupTitles[group.id]}</h2><p>{t.groupNotes[group.id]}</p></div>
        </div>
        <div className="guide-token-grid">
          {group.keys.map(key=><article className="guide-token" key={key}>
            <button className="guide-token-copy" type="button" onClick={()=>onCopy(tokens[key])} aria-label={`${t.copy} ${key} ${tokens[key]}`}>
              <span className="guide-token-swatch" style={{background:tokens[key]}} aria-hidden="true"/>
              <span className="guide-token-value"><code>{key}</code><small>{tokens[key]}</small></span>
              <span className="guide-copy-label">{t.copy}<span aria-hidden="true"> ↗</span></span>
            </button>
            <p>{t.roles[key]}</p>
          </article>)}
        </div>
        {group.id==='text'&&<p className="guide-wheel-note">{t.wheelNote}</p>}
      </section>)}
    </div>
    <a className="text-link" href="#palettes">{t.back} ↗</a>
  </section>;
}
