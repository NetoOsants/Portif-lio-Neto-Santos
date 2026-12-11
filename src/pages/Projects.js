import React, {createElement as h} from 'react';
import CaseStudy from '../components/CaseStudy';
import {projects} from '../projects';

const pointerMotion = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");

function tiltPreview(event) {
  if (event.pointerType !== "mouse" || !pointerMotion.matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  card.style.setProperty("--tilt-x", (-y * 7).toFixed(2) + "deg");
  card.style.setProperty("--tilt-y", (x * 9).toFixed(2) + "deg");
}

function resetPreview(event) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

function Hero() {
  return h("section", { className: "project-intro", "aria-labelledby": "nome" },
    h("div", { className: "hero" },
      h("div", { className: "intro" },
        h("h1", { id: "nome" }, "Neto ", h("em", null, "Santos")),
        h("p", { className: "role" }, "Engenharia de Software · CEUMA")),
      h("div", { className: "hero-description" },
        h("p", { className: "hero-statement" }, "Faço o front-end de sistemas usados para acompanhar obras e organizar dados."),
        h("a", { className: "button", href: "#projetos" },
          "Ver projetos", h("span", { "aria-hidden": true }, "↓")))),
    h("nav", { className: "featured-projects", "aria-label": "Projetos em destaque" },
      projects.map(project => h("a", {
        className: "featured-project " + project.id,
        key: project.id,
        href: "#" + project.id,
        "aria-label": "Ver estudo de caso de " + project.name,
        onPointerMove: tiltPreview,
        onPointerLeave: resetPreview,
        onPointerCancel: resetPreview,
      },
      h("span", { className: "featured-caption" },
        h("span", { className: "featured-area" }, project.area),
        h("strong", null, project.name),
        h("span", { className: "featured-summary" }, project.preview)),
      h("span", { className: "featured-screen" },
        h("img", {
          src: "/telas/" + project.screens[0][0] + ".webp",
          alt: "",
          decoding: "async",
        })),
      h("span", { className: "featured-action", "aria-hidden": true }, "Ver projeto →")))));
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
