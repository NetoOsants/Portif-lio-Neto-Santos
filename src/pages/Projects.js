import {createElement as h, Fragment, useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import {projects} from '../projects';

const spotlightMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function Hero() {
  const spotlight = useRef(null);

  function moveSpotlight(event) {
    if (event.pointerType !== 'mouse' || !spotlightMotion.matches) return;
    const {left, top} = event.currentTarget.getBoundingClientRect();
    spotlight.current.style.transform = `translate3d(${event.clientX - left}px, ${event.clientY - top}px, 0)`;
  }

  return h('section', {className:'hero', 'aria-labelledby':'nome'},
    h('div', {className:'hero-copy'},
      h('h1', {id:'nome', 'aria-label':'Neto Santos'},
        h('span', {className:'hero-line'}, 'Neto '),
        h('span', {className:'hero-line'}, 'Santos', h('span', {className:'hero-period', 'aria-hidden':true}, '.'))),
      h('p', {className:'hero-role'}, 'Desenvolvedor front-end'),
      h('p', {className:'hero-statement'}, 'Faço interfaces para acompanhar obras e organizar dados.'),
      h('p', {className:'hero-education'}, 'Engenharia de Software · CEUMA'),
      h('div', {className:'hero-actions'},
        h('a', {className:'hero-primary', href:'#projetos'}, 'Ver projetos ', h('span', {'aria-hidden':true}, '↓')),
        h(Link, {className:'hero-secondary', to:'/sobre'}, 'Sobre mim ', h('span', {'aria-hidden':true}, '↗')))),
    h('nav', {className:'featured-projects', 'aria-label':'Projetos em destaque', onPointerMove:moveSpotlight},
      h('span', {className:'featured-glow', ref:spotlight, 'aria-hidden':true}),
      projects.map(project => h('a', {
        className:`featured-project ${project.id}`,
        key:project.id, href:`#${project.id}`,
        'aria-label':`Ver estudo de caso de ${project.name}`,
      },
        h('span', {className:'featured-caption'}, project.name, h('span', {'aria-hidden':true}, '↗')),
        h('span', {className:'featured-screen'}, h('img', {
          src:`/telas/${project.screens[0][0]}.webp`,
          alt:'', decoding:'async',
        }))))));
}

export default function Projects() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return h(Fragment, null,
    h('a', {className:'skip', href:'#projetos'}, 'Pular para os projetos'),
    h('main', null, h(Hero),
      h('section', {id:'projetos', 'aria-labelledby':'estudos'},
        h('div', {className:'study-nav'},
          h('h2', {id:'estudos'}, 'Projetos selecionados'),
          h('nav', {'aria-label':'Ir para um estudo de caso'},
            projects.map(({id, name}) => h('a', {key:id, href:`#${id}`}, name)))),
        h('div', {className:'study-list'}, projects.map(project => h(CaseStudy, {key:project.id, project}))))));
}
