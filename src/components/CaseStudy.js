import React, {createElement as h} from 'react';
import {MousePointerClick, Scan, Images, ArrowLeft, ArrowRight} from 'lucide-react';
import ProjectMark from './ProjectMark';
import useGallerySwipe from '../hooks/useGallerySwipe';
import DiarioDemo from './DiarioDemo';
import AdequaDemo from './AdequaDemo';
import ProjectFrame from './ProjectFrame';
import {useLocation} from 'react-router-dom';

function Photo({screen, ...props}) {
  return h("img", {src:"/telas/" + screen[0] + ".webp", alt:screen[2], ...props});
}
export default function CaseStudy({project}) {
  const {hash} = useLocation();
  const [testing, setTesting] = React.useState(hash === '#' + project.demoId);
  const toggle = React.useRef(null);
  const water = project.id === 'transagua';
  const [title, acronym] = project.name.split(' ');

  function revealPanel(behavior) {
    const control = toggle.current;
    const article = control.closest('article');
    const stacked = matchMedia('(max-width: 900px)').matches;
    const target = stacked ? control : article;
    target.scrollIntoView({behavior,block:'start'});
  }

  React.useEffect(() => {
    if (hash !== '#' + project.demoId) return;
    setTesting(true);
    const frame = requestAnimationFrame(() => {
      toggle.current.focus({preventScroll:true});
      revealPanel('instant');
    });
    return () => cancelAnimationFrame(frame);
  }, [hash,project.demoId]);

  function switchView() {
    setTesting(current => !current);
    revealPanel('auto');
  }

  return h('article',{className:'study '+project.id,id:project.id,'aria-labelledby':project.id+'-titulo'},
    h('div',{className:'case-intro'},
      h('p',{className:'area'},h(ProjectMark,{water}),project.area),
      h('h3',{id:project.id+'-titulo'},title,' ',h('em',null,acronym)),
      h('p',{className:'case-summary'},project.summary),
      h('p',{className:'case-prompt'},project.prompt),
      h('button',{className:'demo-switch',type:'button',ref:toggle,onClick:switchView,
        'aria-expanded':testing,'aria-controls':project.demoId},
        h(testing ? Images : MousePointerClick,{size:21,'aria-hidden':true}),
        testing ? 'Voltar às telas' : project.demoLabel)),
    h('div',{className:'case-view'},
      h('div',{className:'demo-panel',hidden:!testing},water ? h(DiarioDemo) : h(AdequaDemo)),
      h(Gallery,{project, hidden:testing})));
}

function Gallery({project,hidden}) {
  const [index, setIndex] = React.useState(0);
  const [magnified, setMagnified] = React.useState(false);
  const dialog = React.useRef(null);
  const imageViewport = React.useRef(null);
  const {screens} = project;
  const screen = screens[index];
  const previousScreen = screens[(index + screens.length - 1) % screens.length];
  const nextScreen = screens[(index + 1) % screens.length];
  const {trackRef, touchHandlers, consumeSwipeClick} = useGallerySwipe(index, advance);

  function advance(offset) {
    setIndex(previous => (previous + offset + screens.length) % screens.length);
    imageViewport.current?.scrollTo(0, 0);
  }
  function openGallery(event) {
    if (consumeSwipeClick(event)) return;
    setMagnified(false);
    imageViewport.current?.scrollTo(0, 0);
    dialog.current.showModal();
    dialog.current.querySelector('.close-viewer').focus();
  }

  function handleViewerKeys(event) {
    if (magnified && event.target === imageViewport.current) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      advance(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function toggleMagnification() {
    imageViewport.current.scrollTo(0, 0);
    setMagnified(current => !current);
  }
  return h('section',{className:'project-gallery',hidden,id:project.id+'-telas',
    'aria-label':'Telas de '+project.name},
    h(ProjectFrame,{waterEffect:project.id==='transagua'},
      h("div",{className:"display",...touchHandlers},
        h("button",{type:"button",className:"image-button",onClick:openGallery,"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h("span",{className:"image-track",ref:trackRef},
            h(Photo,{key:previousScreen[0],screen:previousScreen,alt:"","aria-hidden":true,decoding:"async",fetchpriority:"low"}),
            h(Photo,{key:screen[0],screen,decoding:"async",fetchpriority:"low"}),
            h(Photo,{key:nextScreen[0],screen:nextScreen,alt:"","aria-hidden":true,decoding:"async",fetchpriority:"low"})),
          h("span",{className:"expand"},h(Scan,{size:16}),"Ampliar")))),
    h('div',{className:'screen-list',role:'group','aria-label':'Selecionar tela'},
      screens.map((item,i)=>h('button',{type:'button',key:item[0],className:'screen-item',
        'aria-pressed':index===i,onClick:()=>setIndex(i)},item[1]))),
    h('div',{className:'gallery-bar'},
      h('div',{className:'caption','aria-live':'polite','aria-atomic':true},
        h('span',{className:'counter'},'0'+(index+1)+' / 0'+screens.length),
        h('div',{key:screen[0],className:'caption-content'},h('h4',null,screen[2]),h('p',null,screen[3]))),
      h('div',{className:'gallery-arrows'},[-1,1].map(dir=>h('button',{type:'button',key:dir,
        'aria-label':(dir<0?'Tela anterior de ':'Próxima tela de ')+project.name,
        onClick:()=>advance(dir)},h(dir<0?ArrowLeft:ArrowRight,{size:20}))))),
    h("dialog",{ref:dialog,className:"lightbox","aria-label":"Galeria ampliada de "+project.name,onKeyDown:handleViewerKeys},
      h("div",{className:"viewer-bar"},h("strong",null,project.name),
        h("div",{className:"viewer-actions"},
          h("button",{type:"button",className:"viewer-button",onClick:toggleMagnification},magnified ? "Ajustar à tela" : "Ver detalhes"),
          h("button",{type:"button",className:"viewer-button close-viewer",onClick:()=>dialog.current.close()},"Fechar"))),
      h("div",{
        ref:imageViewport,className:magnified ? "zoom-image zoom-image-magnified" : "zoom-image",
        tabIndex:magnified ? 0 : undefined,role:"region","aria-label":"Captura de tela",
      },h(Photo,{screen,loading:"lazy"})),
      h("div",{className:"viewer-bar"},h("button",{className:"viewer-button",onClick:()=>advance(-1)},"Anterior"),
        h("span",{"aria-live":"polite"},(index+1)+" / "+project.screens.length+" · "+screen[1]),h("button",{className:"viewer-button",onClick:()=>advance(1)},"Próxima"))));
}

