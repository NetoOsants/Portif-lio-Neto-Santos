import React, {createElement as h} from 'react';
import {createWaterSurface} from './water';
function Photo({screen, ...props}) {
  return h("img", {src:"/telas/" + screen[0] + ".webp", alt:screen[2], ...props});
}
function ProjectStage({project}) {
  const [flowRun, setFlowRun] = React.useState(0);
  const stage = React.useRef(null);
  const canvas = React.useRef(null);
  const water = React.useRef(null);
  const isWater = project.id === "transagua";

  React.useEffect(() => {
    const element = stage.current;
    const surface = canvas.current ? createWaterSurface(canvas.current) : null;
    water.current = surface;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.27 && !element.classList.contains("stage-in-view")) {
        element.classList.add("stage-in-view");
        surface?.enter();
      } else if (!entry.isIntersecting) {
        element.classList.remove("stage-in-view");
        surface?.stop();
      }
    }, { threshold: [0, 0.27] });
    observer.observe(element);
    return () => {
      observer.disconnect();
      surface?.destroy();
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
    isWater
      ? h("div", {className:"stage-art water-art", "aria-hidden":true,
          onPointerDown:rippleAtPointer,
          onPointerMove:event=>{if(event.pointerType==="mouse") rippleAtPointer(event);}},
          h("div",{className:"water-bands"},h("i"),h("i"),h("i"),h("i"),h("i")),
          h("canvas",{className:"water-canvas",ref:canvas}))
      : h("div",{className:"stage-art data-art",key:flowRun,"aria-hidden":true,"data-replay":flowRun > 0 ? "" : undefined},
          h("div",{className:"flow-traces"},h("i"),h("i"),h("i")),
          h("div",{className:"flow-nodes"},Array.from({length:6},(_,index)=>
            h("i",{key:index,style:{"--node":index}})))),
    h("div",{className:"stage-copy"},
      h("p",{className:"area"},project.area),
      h("h3",{id:project.id+"-titulo"},project.name),
      h("p",{className:"summary"},project.summary),
      isWater
        ? h("button",{type:"button",className:"ripple-button",
          onClick:()=>water.current?.ripple(0.75,0.76,1.15)},"Criar ondas")
        : h("button",{type:"button",className:"ripple-button flow-button",
          onClick:()=>setFlowRun(run => run + 1)},"Animar o fluxo")));
}

export default function CaseStudy({project}) {
  const [index, setIndex] = React.useState(0);
  const [magnified, setMagnified] = React.useState(false);
  const dialog = React.useRef(null);
  const imageViewport = React.useRef(null);
  const galleryTitle = React.useRef(null);
  const touchStart = React.useRef(null);
  const swiped = React.useRef(false);
  const screen = project.screens[index];
  const decisionScreen = project.screens.findIndex(([id]) => id === project.context.screen);

  function showDecisionScreen() {
    setIndex(decisionScreen);
    galleryTitle.current.focus({ preventScroll: true });
    galleryTitle.current.scrollIntoView({ block: "start" });
  }
  function advance(offset) {
    setIndex(previous => (previous + offset + project.screens.length) % project.screens.length);
    imageViewport.current?.scrollTo(0, 0);
  }
  function startSwipe(event) {
    swiped.current = false;
    touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
  }
  function endSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length > 0) return;
    const end = event.changedTouches[0];
    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) < 45 || Math.abs(horizontal) <= Math.abs(vertical) * 1.25) return;
    swiped.current = true;
    advance(horizontal < 0 ? 1 : -1);
  }
  function openGallery(event) {
    if (swiped.current && event.detail !== 0) {
      swiped.current = false;
      return;
    }
    setMagnified(false);
    imageViewport.current?.scrollTo(0, 0);
    dialog.current.showModal();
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
    h(ProjectStage,{project}),
    h("dl", { className: "case-context", "aria-label": "Contexto do projeto" },
      h("div", null, h("dt", null, "O problema"), h("dd", null, project.context.challenge)),
      h("div", null, h("dt", null, "O que eu fiz"), h("dd", null, project.context.contribution)),
      h("div", null, h("dt", null, "Um detalhe da tela"),
        h("dd", null, project.context.decision,
          decisionScreen >= 0 && h("button", {
            type: "button", className: "case-screen-link", onClick: showDecisionScreen,
          }, project.context.screenLabel, h("span", { "aria-hidden": true }, " ↓"))))),
    h("section",{className:"project-gallery",id:project.id+"-telas","aria-labelledby":project.id+"-galeria"},
    h("div",{className:"gallery-heading"},
      h("h4",{id:project.id+"-galeria",ref:galleryTitle,tabIndex:-1},"Telas do projeto"),
      h("div",{className:"screen-list",role:"group","aria-label":"Telas de " + project.name},
        project.screens.map((item,i)=>h("button",{type:"button",key:item[0],className:"screen-item","aria-pressed":index===i,onClick:()=>setIndex(i)},
          h(Photo,{screen:item,alt:"",loading:"lazy",decoding:"async"}),
          h("span",null,item[1]))))),
    h("div",{className:"exhibit"},
      h("div",{className:"display",onTouchStart:startSwipe,onTouchEnd:endSwipe,
        onTouchCancel:()=>{touchStart.current=null;},
        onPointerDown:event=>{if(event.pointerType==="mouse") swiped.current=false;}},
        h("button",{type:"button",className:"image-button",onClick:openGallery,"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h(Photo,{key:screen[0],screen,decoding:"async",loading:"lazy"}),h("span",{className:"expand"},"Ampliar ⤢")))),
    h("p",{className:"swipe-hint"},"Deslize a imagem para trocar de tela"),
    h("div",{className:"caption","aria-live":"polite"},
      h("span",{className:"counter"},"Tela "+(index+1)+" de "+project.screens.length),
      h("div",{key:screen[0],className:"caption-content"},h("h5",null,screen[2]),h("p",null,screen[3])))),
    h("dialog",{ref:dialog,className:"lightbox","aria-label":"Galeria ampliada de "+project.name,onKeyDown:handleViewerKeys},
      h("div",{className:"viewer-bar"},h("strong",null,project.name),
        h("div",{className:"viewer-actions"},
          h("button",{type:"button",className:"viewer-button",onClick:toggleMagnification},magnified ? "Ajustar à tela" : "Ver detalhes"),
          h("button",{type:"button",className:"viewer-button",onClick:()=>dialog.current.close(),autoFocus:true},"Fechar"))),
      h("div",{
        ref:imageViewport,className:magnified ? "zoom-image zoom-image-magnified" : "zoom-image",
        tabIndex:magnified ? 0 : undefined,role:"region","aria-label":"Captura de tela",
      },h(Photo,{screen,loading:"lazy"})),
      h("div",{className:"viewer-bar"},h("button",{className:"viewer-button",onClick:()=>advance(-1)},"Anterior"),
        h("span",{"aria-live":"polite"},(index+1)+" / "+project.screens.length+" · "+screen[1]),h("button",{className:"viewer-button",onClick:()=>advance(1)},"Próxima"))));
}

