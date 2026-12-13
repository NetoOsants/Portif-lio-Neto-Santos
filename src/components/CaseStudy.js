import React, {createElement as h} from 'react';
import {ClipboardList, FileSearch, Scan, Images, ArrowLeft, ArrowRight} from 'lucide-react';
import ProjectMark from './ProjectMark';
import useGallerySwipe from '../hooks/useGallerySwipe';
import DiarioDemo from './DiarioDemo';
import AdequaDemo from './AdequaDemo';
import {createWaterSurface} from './water';
function Photo({screen, ...props}) {
  return h("img", {src:"/telas/" + screen[0] + ".webp", alt:screen[2], ...props});
}
function WaterStage({project}) {
  const stage = React.useRef(null);
  const canvas = React.useRef(null);
  const water = React.useRef(null);

  React.useEffect(() => {
    if (!canvas.current) return;
    const element = stage.current;
    const surface = createWaterSurface(canvas.current);
    water.current = surface;
    let hasEntered = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.27 && !hasEntered) {
        hasEntered = true;
        surface.enter();
      } else if (!entry.isIntersecting) {
        surface.stop();
        hasEntered = false;
      }
    }, { threshold: [0, 0.27] });
    observer.observe(element);
    return () => {
      observer.disconnect();
      surface.destroy();
      water.current = null;
    };
  }, []);

  function rippleAtPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    water.current?.ripple(
      (event.clientX - bounds.left) / bounds.width,
      (event.clientY - bounds.top) / bounds.height,
      event.type === "pointerdown" ? 1.15 : 0.52
    );
  }

  return h("div", {ref:stage, className:"project-stage"},
    h("div", {className:"stage-art water-art", "aria-hidden":true,
      onPointerDown:rippleAtPointer,
      onPointerMove:event=>{if(event.pointerType==="mouse") rippleAtPointer(event);}},
      h("div",{className:"water-bands"},h("i"),h("i"),h("i"),h("i"),h("i")),
      h("canvas",{className:"water-canvas",ref:canvas})),
    h("div",{className:"stage-copy"},
      h("p",{className:"area"},h(ProjectMark,{water:true}),project.area),
      h("h3",{id:project.id+"-titulo"},project.name),
      h("p",{className:"summary"},project.summary)));
}

export default function CaseStudy({project}) {
  const [index, setIndex] = React.useState(0);
  const [magnified, setMagnified] = React.useState(false);
  const dialog = React.useRef(null);
  const imageViewport = React.useRef(null);
  const galleryTitle = React.useRef(null);
  const {screens} = project;
  const screen = screens[index];
  const previousScreen = screens[(index + screens.length - 1) % screens.length];
  const nextScreen = screens[(index + 1) % screens.length];
  const decisionScreen = screens.findIndex(([id]) => id === project.context.screen);
  const {trackRef, touchHandlers, consumeSwipeClick} = useGallerySwipe(index, advance);

  function showDecisionScreen() {
    setIndex(decisionScreen);
    galleryTitle.current.focus({ preventScroll: true });
    galleryTitle.current.scrollIntoView({ block: "start" });
  }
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
  return h("article", {className:"study " + project.id, id:project.id, "aria-labelledby":project.id+"-titulo"},
    project.id === "transagua" ? h(WaterStage,{project}) : h("div", {className:"adequa-intro"},
      h("svg",{className:"circuit",viewBox:"0 0 220 160","aria-hidden":true,fill:"none"},
        [0,1,2,3,4].map(i=>h("g",{key:i,transform:"translate("+(i*15)+" "+(i*12)+")"},
          h("path",{d:"M0 138H52L118 72V34L154 -2H235"}),
          h("circle",{cx:118,cy:34,r:3}),
          h("path",{className:"packet",d:"M0 138H52L118 72V34L154 -2H235",style:{"--delay":i*.12+"s"}})))) ,
      h("div", null, h("p",{className:"area"},h(ProjectMark),project.area), h("h3", {id:project.id+"-titulo"}, project.name)),
      h("p", {className:"summary"}, project.summary)),

    h("section",{className:"project-gallery",id:project.id+"-telas","aria-labelledby":project.id+"-galeria"},
    h("div",{className:"gallery-bar"},h("h4",{className:"gallery-title",id:project.id+"-galeria",ref:galleryTitle,tabIndex:-1},h(Images,{size:18}),"Telas do projeto"),
      h("div",null,[-1,1].map(dir=>h("button",{type:"button",key:dir,"aria-label":(dir<0?"Tela anterior de ":"Próxima tela de ")+project.name,onClick:()=>advance(dir)},h(dir<0?ArrowLeft:ArrowRight,{size:22}))))),
    h("div",{className:"exhibit",onPointerMove:event=>{
      if (event.pointerType!=="mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const box=event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--spot", (event.clientX-box.left)+"px "+(event.clientY-box.top)+"px");
    }},
      h("div",{className:"display",...touchHandlers},
        h("button",{type:"button",className:"image-button",onClick:openGallery,"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h("span",{className:"image-track",ref:trackRef},
            h(Photo,{key:previousScreen[0],screen:previousScreen,alt:"","aria-hidden":true,decoding:"async",loading:"lazy"}),
            h(Photo,{key:screen[0],screen,decoding:"async",loading:"lazy"}),
            h(Photo,{key:nextScreen[0],screen:nextScreen,alt:"","aria-hidden":true,decoding:"async",loading:"lazy"})),
          h("span",{className:"expand"},h(Scan,{size:16}),"Ampliar")))),
    h("p",{className:"swipe-hint"},"Deslize a imagem para trocar de tela"),
    h("div",{className:"screen-list",role:"group","aria-label":"Telas de " + project.name},
      screens.map((item,i)=>h("button",{type:"button",key:item[0],className:"screen-item","aria-pressed":index===i,onClick:()=>setIndex(i)},
        h(Photo,{screen:item,alt:"",loading:"lazy",decoding:"async"}),
        h("span",null,item[1])))),
    h("div",{className:"caption","aria-live":"polite"},
      h("span",{className:"counter"},"Tela "+(index+1)+" de "+project.screens.length),
      h("div",{key:screen[0],className:"caption-content"},h("h5",null,screen[2]),h("p",null,screen[3])))),
    h("dl", { className: "case-context", "aria-label": "Contexto do projeto" },
      h("div", null, h("dt", null, "O problema"), h("dd", null, project.context.challenge)),
      h("div", null, h("dt", null, "O que eu fiz"), h("dd", null, project.context.contribution)),
      h("div", null, h("dt", null, "Um detalhe da tela"),
        h("dd", null, project.context.decision,
          decisionScreen >= 0 && h("button", {
            type: "button", className: "case-screen-link", onClick: showDecisionScreen,
          }, project.context.screenLabel, h("span", { "aria-hidden": true }, " ↑"))))),
    h("details",{className:"demo-drawer"},
      h("summary",null, h(project.id==="transagua"?ClipboardList:FileSearch,{size:22}),project.id==="transagua" ? "Testar o diário de obra" : "Explorar o cadastro",h("span",{"aria-hidden":true},"+")),
      project.id==="transagua" ? h(DiarioDemo) : h(AdequaDemo)),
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

