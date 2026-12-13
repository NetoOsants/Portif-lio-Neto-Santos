import {createElement as h, Fragment, useEffect} from 'react';
import {Link} from 'react-router-dom';
import CaseStudy from '../components/CaseStudy';
import Knot from '../components/Knot';
import {projects} from '../projects';

function Hero() {
  return h('section', {className:'hero', 'aria-labelledby':'nome'},
    h('div', {className:'hero-copy'},
      h('p', {className:'hero-role'}, 'Desenvolvedor front-end'),
      h('h1', {id:'nome', 'aria-label':'Neto Santos'},
        h('span', {className:'hero-line'}, 'Neto '),
        h('span', {className:'hero-line'}, 'Santos', h('span', {className:'hero-period', 'aria-hidden':true}, '.'))),
      h('p', {className:'hero-statement'}, 'Estudo Engenharia de Software no CEUMA. Criei interfaces para equipes de obras e de proteção de dados.'),
      h('div', {className:'hero-actions'},
        h('a', {className:'hero-primary', href:'#projetos'}, 'Ver projetos ', h('span', {'aria-hidden':true}, '↓')),
        h(Link, {className:'hero-secondary', to:'/sobre'}, 'Sobre mim ', h('span', {'aria-hidden':true}, '↗')))),
    h(Knot));
}

export default function Projects() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return h(Fragment, null,

    h('main', null, h(Hero),
      h('section', {id:'projetos', 'aria-labelledby':'estudos'},
        h('div', {className:'study-nav'},
          h('h2', {id:'estudos'}, 'Projetos selecionados'),
          h('nav', {'aria-label':'Ir para um estudo de caso'},
            projects.map(({id, name},i) => h('a', {key:id, href:`#${id}`}, h('span',null,'0'+(i+1)),name)))),
        h('div', {className:'study-list'}, projects.map(project => h(CaseStudy, {key:project.id, project}))))));
}
