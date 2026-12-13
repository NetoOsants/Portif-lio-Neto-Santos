import {createElement as h, useEffect, useRef, useState} from 'react';
import {ArrowUp, ArrowUpRight, Check, Copy, GitBranch, Mail, Phone} from 'lucide-react';

const email='sneto8358@gmail.com';
const links=[
  [Mail,'E-mail',email,'mailto:'+email],
  [Phone,'Telefone','(98) 99243-1819','tel:+5598992431819'],
  [GitBranch,'GitHub','NetoOsants','https://github.com/NetoOsants'],
];

function Wave() {
  return h('svg',{className:'contact-wave',viewBox:'0 0 600 190',fill:'none','aria-hidden':true},
    Array.from({length:35},(_,i)=>h('path',{key:i,
      d:`M-5 ${70+i*2} C130 ${-130+i*7} 225 ${305-i*6} 340 ${132-i*2} S510 ${12+i*5} 620 ${120-i*3}` })));
}

export default function Contact() {
  const [status,setStatus]=useState('');
  const timer=useRef(null);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copiado!');
    } catch {
      setStatus('Selecione o e-mail acima para copiar.');
    }
    clearTimeout(timer.current);
    timer.current=setTimeout(()=>setStatus(''),3500);
  }
  return h('footer',{id:'contato',className:'site-end contact','aria-labelledby':'contact-title'},
    h('div',{className:'contact-intro'},
      h('p',{className:'section-kicker'},'Contato'),
      h('h2',{id:'contact-title'},'Vamos conversar',h('span',null,'?')),
      h(Wave)),
    h('div',{className:'channels'},
      h('address',null,links.map(([Icon,label,value,href])=>h('a',{href,key:label},
        h(Icon,{size:23}),h('div',null,h('span',null,label),h('strong',null,value)),h(ArrowUpRight,{size:22})))),
      h('div',{className:'copy-line'},h('button',{type:'button',onClick:copyEmail},
        h(status==='Copiado!'?Check:Copy,{size:17}),'Copiar e-mail'),h('span',{role:'status'},status))),
    h('div',{className:'sign-off'},h('span',null,'Neto Santos'),h('a',{href:'#inicio'},'Voltar ao topo',h(ArrowUp,{size:17}))));
}
