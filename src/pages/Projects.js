import React, {createElement as h} from 'react';
import CaseStudy from '../components/CaseStudy';
import {projects} from '../projects';
function Hero() {
  return h("section", {className:"hero", "aria-labelledby":"nome"},
    h("div",{className:"intro"},
      h("h1",{id:"nome"},"Neto ",h("em",null,"Santos")),
      h("p",{className:"role"},"Estudante de Engenharia de Software")),
    h("div",{className:"hero-description"},
      h("p",{className:"lead"},"Dois projetos que mostram meu trabalho com interfaces para acompanhamento de obras e gestão de dados."),
      h("a",{className:"button",href:"#projetos"},"Ver projetos")));
}
export default function Projects() {
  const main = React.useRef(null);
  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.16});

    main.current.querySelectorAll(".exhibit").forEach(element => observer.observe(element));
    const anchor = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({behavior:"instant"});
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(anchor);
    };
  }, []);

  return h(React.Fragment,null,
    h("a",{className:"skip",href:"#projetos"},"Pular para os projetos"),

    h("main",{ref:main},h(Hero),
      h("section",{id:"projetos","aria-labelledby":"estudos"},
        h("div",{className:"study-nav"},h("h2",{id:"estudos"},"Estudos de caso"),h("nav",{"aria-label":"Ir para um estudo de caso"},
          projects.map(project=>h("a",{className:project.id,key:project.id,href:"#"+project.id},project.name)))),
        h("div",{className:"study-list"},projects.map(project=>h(CaseStudy,{key:project.id,project}))))));
}
