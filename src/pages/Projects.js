import {createElement as h, Fragment, useEffect} from 'react';
import {Link} from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import DiarioDemo from '../components/DiarioDemo';
import {projects} from '../projects';

function Hero() {
  return h('section', {className:'hero', 'aria-labelledby':'nome'},
    h('div', {className:'hero-copy'},
      h('h1', {id:'nome', 'aria-label':'Neto Santos'},
        h('span', {className:'hero-line'}, 'Neto '),
        h('span', {className:'hero-line'}, 'Santos', h('span', {className:'hero-period', 'aria-hidden':true}, '.'))),
      h('p', {className:'hero-role'}, 'Desenvolvedor front-end'),
      h('p', {className:'hero-statement'}, 'Programo interfaces para quem precisa acompanhar obras e organizar dados no dia a dia.'),
      h('p', {className:'hero-education'}, 'Engenharia de Software · CEUMA'),
      h('div', {className:'hero-actions'},
        h('a', {className:'hero-primary', href:'#projetos'}, 'Ver projetos ', h('span', {'aria-hidden':true}, '↓')),
        h(Link, {className:'hero-secondary', to:'/sobre'}, 'Sobre mim ', h('span', {'aria-hidden':true}, '↗')))),
    h(DiarioDemo));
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
