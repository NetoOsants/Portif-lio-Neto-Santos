import React, {createElement as h} from 'react';
import {createWaterSurface} from './water';

function Circuit() {
  const path = 'M-20 151H53L124 80V36L175 -15H270';
  return h('svg',{className:'circuit',viewBox:'0 0 240 160',preserveAspectRatio:'none','aria-hidden':true,fill:'none'},
    Array.from({length:10},(_,i)=>h('g',{key:i,transform:`translate(${(i-4)*18} ${(i-4)*10})`},
      h('path',{d:path}),
      h('circle',{cx:124,cy:36,r:2}),
      h('path',{className:'packet',d:path,style:{'--delay':i*.09+'s'}}))));
}

function Contours() {
  return h('svg',{className:'contours',viewBox:'0 0 240 160',preserveAspectRatio:'none',fill:'none','aria-hidden':true},
    Array.from({length:35},(_,i)=>h('path',{key:i,
      d:`M-5 ${i*5} C60 ${60+i*3} 110 ${i*7-130} 245 ${i*6}` })));
}

export default function ProjectFrame({waterEffect, children}) {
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
  }, [waterEffect]);

  function rippleAtPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    water.current?.ripple(
      (event.clientX - bounds.left) / bounds.width,
      (event.clientY - bounds.top) / bounds.height,
      event.type === "pointerdown" ? 1.15 : 0.52
    );
  }

  function move(event) {
    if (event.pointerType !== 'mouse') return;
    if (waterEffect) rippleAtPointer(event);
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot', (event.clientX-box.left)+'px '+(event.clientY-box.top)+'px');
  }

  return h('div',{ref:stage, className:'exhibit',onPointerMove:move,
    onPointerDown:waterEffect ? rippleAtPointer : undefined},
    waterEffect ? h(React.Fragment,null,h(Contours),h('canvas',{className:'water-canvas',ref:canvas,'aria-hidden':true})) : h(Circuit),
    children);
}
