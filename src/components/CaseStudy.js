import React, {createElement as h} from 'react';
import useGallerySwipe from '../hooks/useGallerySwipe';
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
      h("p",{className:"area"},project.area),
      h("h3",{id:project.id+"-titulo"},project.name),
      h("p",{className:"summary"},project.summary)));
}

function ProcessFlow() {
  const diagram = React.useRef(null);
  React.useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = diagram.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.45) return;
      element.dataset.flowVisible = '';
      observer.disconnect();
    }, {threshold: 0.45});
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return h('figure', {className:'process-flow',ref:diagram},
    h('figcaption', null, 'Abas do cadastro'),
    h('ul', {className:'process-branches'}, ['Armazenamento', 'Backup', 'Riscos'].map((label, index) =>
      h('li', {key:label, style:{'--branch':index}},
        h('span', {className:'process-connector', 'aria-hidden':true}),
        h('span', null, label)))));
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
      h("div", null, h("p", {className:"area"}, project.area), h("h3", {id:project.id+"-titulo"}, project.name)),
      h("p", {className:"summary"}, project.summary)),
    h("section",{className:"project-gallery",id:project.id+"-telas","aria-labelledby":project.id+"-galeria"},
    h("h4",{className:"gallery-title",id:project.id+"-galeria",ref:galleryTitle,tabIndex:-1},"Telas do projeto"),
    h("div",{className:"exhibit"},
      h("div",{className:"display",...touchHandlers},
        h("button",{type:"button",className:"image-button",onClick:openGallery,"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h("span",{className:"image-track",ref:trackRef},
            h(Photo,{key:previousScreen[0],screen:previousScreen,alt:"","aria-hidden":true,decoding:"async",loading:"lazy"}),
            h(Photo,{key:screen[0],screen,decoding:"async",loading:"lazy"}),
            h(Photo,{key:nextScreen[0],screen:nextScreen,alt:"","aria-hidden":true,decoding:"async",loading:"lazy"})),
          h("span",{className:"expand"},"Ampliar ⤢")))),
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
          project.id === "adequa" && h(ProcessFlow),
          decisionScreen >= 0 && h("button", {
            type: "button", className: "case-screen-link", onClick: showDecisionScreen,
          }, project.context.screenLabel, h("span", { "aria-hidden": true }, " ↑"))))),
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

