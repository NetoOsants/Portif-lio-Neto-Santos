import {createElement as h,useState} from 'react';
import {sampleCurve} from './Knot';

// Same curve as the homepage. This view shows its individual samples.
export default function CurveStudy() {
  const [count,setCount]=useState(64);
  const points=sampleCurve(count);
  return h('figure',{className:'curve-study'},
    h('svg',{viewBox:'-4 -4 8 8','aria-hidden':true,fill:'none'},
      h('g',{transform:'rotate(-25)'},
        h('polygon',{points:points.map(([x,y])=>x+','+y).join(' '),strokeWidth:.023}),
        points.map(([x,y,z],i)=>h('circle',{key:i,cx:x,cy:y,r:.78+z*.09,
          opacity:.57+z*.25,strokeWidth:.025})))),
    h('figcaption',null,
      h('label',{htmlFor:'samples'},'Pontos na curva'),
      h('input',{id:'samples',type:'range',min:8,max:160,step:4,value:count,
        onChange:event=>setCount(Number(event.target.value))}),
      h('output',{htmlFor:'samples'},count)));
}
