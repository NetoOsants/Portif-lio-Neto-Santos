import {createElement as h, useEffect, useRef, useState} from 'react';
import {ArrowUp, ArrowUpRight, Check, Copy} from 'lucide-react';

const email = 'sneto8358@gmail.com';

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
    h('h2',{id:'contact-title'},'Contato'),
    h('address',null,
      h('a',{className:'mail-link',href:'mailto:'+email,'aria-label':email},
        'sneto8358',h('em',null,'@'),'gmail.com',h(ArrowUpRight,{strokeWidth:1.4})),
      h('div',{className:'contact-options'},
        h('div',{className:'copy-line'},
          h('button',{type:'button',onClick:copyEmail},
            h(status==='Copiado!'?Check:Copy,{size:18}),'Copiar e-mail'),
          h('span',{role:'status'},status)),
        h('a',{href:'tel:+5598992431819'},'(98) 99243-1819',h(ArrowUpRight,{size:18})),
        h('a',{href:'https://github.com/NetoOsants'},'GitHub',h(ArrowUpRight,{size:18})))),
    h('div',{className:'sign-off'},h('span',null,'Neto Santos'),h('a',{href:'#inicio'},'Voltar ao topo',h(ArrowUp,{size:17}))));
}
