import {createElement as h, useEffect, useRef, useState} from 'react';

const tau = Math.PI * 2;
const {sin, cos} = Math;
const curves = [
  {name:'Nó trevo', point:t=>[sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.25*sin(3*t)]},
  {name:'Infinito', point:t=>[2.9*sin(t), 1.55*sin(2*t), 1.3*cos(t)]},
  {name:'Órbita', point:t=>[2.5*cos(t), 2.5*sin(t), 1.45*sin(4*t)]},
];

// Precompute the positions. Blend from the current shape even on rapid clicks.
export function sampleCurve(count,index=0) {
  const {point}=curves[index];
  return Array.from({length:count},(_,i)=>point(tau*i/count));
}

function sample(count) {
  return curves.map((_,index)=>sampleCurve(count,index));
}

function palette(ctx) {
  return Array.from({length:48},(_,i)=>{
    const light = i/47;
    const shine=ctx.createLinearGradient(0,-1,0,1);
    shine.addColorStop(0,'hsl(215 100% '+(51+light*40)+'%)');
    shine.addColorStop(.38,'hsl(224 100% '+(40+light*26)+'%)');
    shine.addColorStop(.75,'hsl(229 95% '+(24+light*28)+'%)');
    shine.addColorStop(1,'hsl(211 100% '+(46+light*42)+'%)');
    return {shine,fill:'hsl(228 94% '+(7+light*21)+'%)'};
  });
}

export default function Knot() {
  const ref = useRef(null);
  const select = useRef(null);
  const [index,setIndex] = useState(0);
  function change(direction) {
    const next = (index + direction + curves.length) % curves.length;
    setIndex(next);
    select.current?.(next);
  }
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const shapes = sample(canvas.clientWidth < 460 ? 160 : 240);
    const colors = palette(ctx);
    const orbit=canvas.parentElement.querySelector('.orbit');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, visible=false, yaw=0, pitch=0, targetX=0, targetY=0;
    let start, last, selected=0, changedAt=0, scroll=0;
    let current=shapes[0], from=current;
    select.current = next=>{
      from=current;
      selected=next;
      changedAt=performance.now();
      schedule();
    };
    function draw(now) {
      frame=0;
      if (!visible) return;
      start ??= now;
      const ease = 1-Math.exp(-.009*Math.min(64,now-(last ?? now-16)));
      last=now;
      const intro = motion.matches ? 0 : Math.max(0,1-(now-start)/1350)**3;
      const t = motion.matches || !changedAt ? 1 : Math.min(1,Math.max(0,(now-changedAt)/720));
      const mix=t*t*(3-2*t);
      const dest=shapes[selected];
      current = t===1 ? dest : from.map((point,i)=>point.map((v,j)=>v+(dest[i][j]-v)*mix));
      yaw += (targetX-yaw)*ease;
      pitch += (targetY-pitch)*ease;
      orbit.style.transform='translate('+(-yaw*12)+'px,'+(pitch*14-scroll*9)+'px) rotate('+(scroll*6+sin(t*Math.PI)*6)+'deg)';
      const u = .22 + yaw + intro*.85 + scroll*.62, v = -.32 + pitch + scroll*.33;
      function rotate(x,y,z) {
        const d = z*cos(u)-x*sin(u);
        return [x*cos(u)+z*sin(u), y*cos(v)-d*sin(v), y*sin(v)+d*cos(v)];
      }
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      const scale = Math.min(canvas.width/7.55,canvas.height/7.85);
      ctx.translate(canvas.width/2,canvas.height*.475);
      ctx.scale(scale,scale);
      ctx.rotate(-.47+scroll*.34+Math.sin(t*Math.PI)*.44);
      // A solid core closes gaps when a ring turns edge-on.
      const points = current.map(([x,y,z])=>rotate(x,y,z));
      const sorted = points.map((p,i)=>({i,p}));
      ctx.beginPath();
      for (const {p:[x,y]} of sorted) ctx.lineTo(x,y);
      ctx.closePath();
      ctx.lineWidth = 1.48;
      ctx.strokeStyle = '#0c31a1';
      ctx.stroke();
      sorted.sort((a,b)=>a.p[2]-b.p[2]);
      for(const {i,p:[x,y,z]} of sorted) {
        const prev=points[(i+points.length-1)%points.length];
        const next=points[(i+1)%points.length];
        const a=next[0]-prev[0], b=next[1]-prev[1], c=next[2]-prev[2];
        const tilt = Math.abs(c)/(Math.hypot(a,b,c)||1);
        const radius=.86+z*.045;
        const light = Math.min(1, Math.max(0,(z+2)/4));
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(Math.atan2(b,a));
        ctx.beginPath();
        ctx.ellipse(0,0,Math.max(.01,radius*tilt),radius,0,0,tau);
        const color=colors[Math.round(light*47)];
        ctx.fillStyle=color.fill;
        ctx.fill();
        ctx.lineWidth=.024;
        ctx.strokeStyle=color.shine;
        ctx.stroke();
        ctx.restore();
      }
      if (intro || t<1 || Math.abs(targetX-yaw)+Math.abs(targetY-pitch)>.001) schedule();
    }
    function schedule() {
      if (visible && !frame) frame=requestAnimationFrame(draw);
    }
    function onScroll() {
      if (!visible) return;
      scroll = motion.matches ? 0 : Math.min(1,Math.max(0,window.scrollY/(canvas.clientHeight+130)));
      schedule();
    }
    function reset() { targetX=targetY=0; if(motion.matches) yaw=pitch=0; onScroll(); }
    function move(e) {
      if(motion.matches) return;
      const box=canvas.getBoundingClientRect();
      targetX=((e.clientX-box.left)/box.width-.5)*1.2;
      targetY=((e.clientY-box.top)/box.height-.5)*-.9;
      schedule();
    }
    function repaint() {
      // Changing the drawing buffer clears it, even when assigned the same size.
      const ratio = Math.min(2, window.devicePixelRatio);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (width !== canvas.width) canvas.width = width;
      if (height !== canvas.height) canvas.height = height;
      if (!visible) return;
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    const size = new ResizeObserver(repaint);
    canvas.addEventListener('contextrestored', repaint);
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      onScroll();
    });
    window.addEventListener('scroll',onScroll,{passive:true});
    observer.observe(canvas);
    size.observe(canvas);
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerleave',reset);
    canvas.addEventListener('pointercancel',reset);
    motion.addEventListener('change',reset);
    return ()=>{
      window.removeEventListener('scroll',onScroll);
      select.current=null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      canvas.removeEventListener('contextrestored', repaint);
      canvas.removeEventListener('pointermove',move);
      canvas.removeEventListener('pointerleave',reset);
      canvas.removeEventListener('pointercancel',reset);
      motion.removeEventListener('change',reset);
    };
  },[]);
  return h('figure',{className:'knot','aria-label':'Formas programadas em Canvas'},
    h('div',{className:'orbit-frame','aria-hidden':true},h('div',{className:'orbit'},
      ['react','figma','javascript','python'].map(icon=>
        h('img',{key:icon,src:'/icones/'+icon+'.svg',alt:'',width:44,height:44})))),
    h('canvas',{ref,'aria-hidden':true}),
    h('figcaption',null,
      h('button',{type:'button',onClick:()=>change(-1),'aria-label':'Forma anterior'},'←'),
      h('span',{'aria-live':'polite','aria-atomic':true},'Fig. 0'+(index+1)+' / '+curves[index].name),
      h('button',{type:'button',onClick:()=>change(1),'aria-label':'Próxima forma'},'→')));
}
