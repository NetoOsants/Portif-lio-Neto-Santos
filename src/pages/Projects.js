import {createElement as h, Fragment, useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import Tools from '../components/Tools';
import Knot from '../components/Knot';
import {projects} from '../projects';

function Role() {
  const label = 'Desenvolvedor front-end';
  const node=useRef(null);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const start=performance.now();
    const symbols='01+<>/{}=';
    const timer=setInterval(()=>{
      const n=motion.matches ? label.length : Math.floor((performance.now()-start)/32);
      node.current.textContent=label.slice(0,n)+label.slice(n).replace(/[^ ]/g,
        ()=>symbols[Math.floor(Math.random()*symbols.length)]);
      if (n>=label.length) clearInterval(timer);
    },48);
    return ()=>clearInterval(timer);
  },[]);
  return h('p',{className:'hero-role'},
    h('span',{className:'sr-only'},label),h('span',{ref:node,'aria-hidden':true},label));
}

function Hero() {
  return h('section', {className:'hero', 'aria-labelledby':'nome'},
    h('div', {className:'hero-copy'},
      h(Role),
      h('h1', {id:'nome', 'aria-label':'Neto Santos'},
        h('span', {className:'hero-line'}, 'Neto '),
        h('span', {className:'hero-line'}, 'Santos', h('span', {className:'hero-period', 'aria-hidden':true}, '.'))),
      h('p', {className:'hero-statement'}, 'Estudo Engenharia de Software no CEUMA. Fiz o front-end do Transágua e do Adequa.'),
      h('div', {className:'hero-actions'},
        h('a', {className:'hero-primary', href:'#projetos'}, 'Ver projetos ', h('span', {'aria-hidden':true}, '↓')),
        h(Link, {className:'hero-secondary', to:'/sobre'}, 'Sobre mim ', h('span', {'aria-hidden':true}, '↗')))),
    h(Knot));
}

export default function Projects() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target=document.getElementById(window.location.hash.slice(1));
      const drawer=target?.closest('details');
      if (drawer) {
        drawer.open=true;
        drawer.querySelector('summary').focus({preventScroll:true});
      }
      (drawer || target)?.scrollIntoView({behavior:'instant'});
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return h(Fragment, null,

    h('main', null, h(Hero), h(Tools),
      h('section', {id:'projetos', 'aria-labelledby':'estudos'},
        h('div', {className:'study-nav'},
          h('h2', {id:'estudos'}, 'Projetos'),
          h('nav', {'aria-label':'Ir para um estudo de caso'},
            projects.map(({id, name},i) => h('a', {key:id, href:`#${id}`}, h('span',null,'0'+(i+1)),name)))),
        h('div', {className:'study-list'}, projects.map(project => h(CaseStudy, {key:project.id, project}))))));
}
