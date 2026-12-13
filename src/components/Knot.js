import {createElement as h, useEffect, useRef} from 'react';

// A trefoil with circular cross sections, ordered from back to front.
const tau = Math.PI * 2;
function center(t) {
  return [Math.sin(t) + 2 * Math.sin(2*t), Math.cos(t) - 2 * Math.cos(2*t), -1.25*Math.sin(3*t)];
}
function section(i) {
  const t = tau*i/240;
  const [x,y,z] = center(t);
  const [a,b,c] = center(t+.001);
  return {x,y,z,dx:a-x,dy:b-y,dz:c-z};
}

export default function Knot() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rings = Array.from({length:240},(_,i)=>section(i));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, visible=false, yaw=0, pitch=0, targetX=0, targetY=0;
    const start=performance.now();
    function draw(now) {
      const intro = motion.matches ? 0 : Math.max(0,1-(now-start)/1500)**3;
      yaw += (targetX-yaw)*.1;
      pitch += (targetY-pitch)*.1;
      const u = .22 + yaw + intro*.65, v = -.32 + pitch;
      const cos=Math.cos, sin=Math.sin;
      function rotate(x,y,z) {
        const d = z*cos(u)-x*sin(u);
        return [x*cos(u)+z*sin(u), y*cos(v)-d*sin(v), y*sin(v)+d*cos(v)];
      }
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      const scale = Math.min(canvas.width/7.55,canvas.height/7.85);
      ctx.translate(canvas.width/2,canvas.height*.475);
      ctx.scale(scale,scale);
      ctx.rotate(-.47);
      // A solid core closes gaps when a ring turns edge-on.
      const sorted = rings.map(r=>({r,p:rotate(r.x,r.y,r.z)}));
      ctx.beginPath();
      for (const {p:[x,y]} of sorted) ctx.lineTo(x,y);
      ctx.closePath();
      ctx.lineWidth = 1.48;
      ctx.strokeStyle = '#0c31a1';
      ctx.stroke();
      sorted.sort((a,b)=>a.p[2]-b.p[2]);
      for(const {r,p:[x,y,z]} of sorted) {
        const [a,b,c]=rotate(r.dx,r.dy,r.dz);
        const tilt = Math.abs(c)/Math.hypot(a,b,c);
        const radius=.86+z*.045;
        const light = Math.min(1, Math.max(0,(z+2)/4));
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(Math.atan2(b,a));
        ctx.beginPath();
        ctx.ellipse(0,0,Math.max(.01,radius*tilt),radius,0,0,tau);
        ctx.fillStyle = 'hsl(228 94% '+(7+light*21)+'%)';
        ctx.fill();
        const shine=ctx.createLinearGradient(0,-radius,0,radius);
        shine.addColorStop(0,'hsl(215 100% '+(51+light*40)+'%)');
        shine.addColorStop(.38,'hsl(224 100% '+(40+light*26)+'%)');
        shine.addColorStop(.75,'hsl(229 95% '+(24+light*28)+'%)');
        shine.addColorStop(1,'hsl(211 100% '+(46+light*42)+'%)');
        ctx.lineWidth=.023;
        ctx.strokeStyle=shine;
        ctx.stroke();
        ctx.restore();
      }
      frame=0;
      if (intro || Math.abs(targetX-yaw)+Math.abs(targetY-pitch)>.001) schedule();
    }
    function schedule() {
      if (visible && !frame) frame=requestAnimationFrame(draw);
    }
    function reset() { targetX=targetY=0; if(motion.matches) yaw=pitch=0; schedule(); }
    function move(e) {
      if(motion.matches) return;
      const box=canvas.getBoundingClientRect();
      targetX=((e.clientX-box.left)/box.width-.5)*1.2;
      targetY=((e.clientY-box.top)/box.height-.5)*-.9;
      schedule();
    }
    const size=new ResizeObserver(()=>{
      const ratio=Math.min(2,window.devicePixelRatio);
      canvas.width=canvas.clientWidth*ratio;
      canvas.height=canvas.clientHeight*ratio;
      schedule();
    });
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      schedule();
    });
    observer.observe(canvas);
    size.observe(canvas);
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerleave',reset);
    canvas.addEventListener('pointercancel',reset);
    motion.addEventListener('change',reset);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      canvas.removeEventListener('pointermove',move);
      canvas.removeEventListener('pointerleave',reset);
      canvas.removeEventListener('pointercancel',reset);
      motion.removeEventListener('change',reset);
    };
  },[]);
  return h('div',{className:'knot','aria-hidden':true},h('canvas',{ref}),h('span',null,'FIG. 01   /   NÓ TREVO'));
}
