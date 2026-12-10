import React, {createElement as h} from 'react';
import {Link} from 'react-router-dom';
import portrait from '../assets/neto-santos.jpeg';
const skills = [
  ["Front-end","Programo telas para a web com HTML, CSS, JavaScript e React."],
  ["UX/UI","Uso o Figma para desenhar telas, organizar campos e planejar a navegação."],
  ["Visão computacional","Estudo visão computacional e deep learning com Python."],
  ["Análise de dados","Concluí um curso de análise de dados e uso Python para explorar os dados na prática."]
];

const tools = [
  ["Python","python"],
  ["Figma","figma"],
  ["HTML","html5"],
  ["CSS","css3"],
  ["JavaScript","javascript"],
  ["React","react"]
];

export default function About() {
  return h(React.Fragment,null,
    h("a",{className:"skip",href:"#perfil"},"Pular para o conteúdo"),

    h("main",{id:"perfil"},
      h("section",{className:"profile-intro","aria-labelledby":"perfil-titulo"},
        h("div",{className:"profile-description"},
          h("h1",{id:"perfil-titulo"},"Sobre ",h("em",null,"mim")),
          h("p",{className:"profile-lead"},"Sou Neto Santos. Estudo Engenharia de Software no CEUMA e trabalhei no front-end de dois projetos para empresas, o Transágua SGOC e o Adequa LGPD."),
          h("p",{className:"profile-note"},"No Transágua, programei telas para o acompanhamento de obras. No Adequa, trabalhei no cadastro de processos e nos fluxos de dados."),
          h(Link,{className:"profile-link",to:"/#projetos"},"Conhecer meus projetos")),
        h("figure",{className:"profile-portrait"},
          h("img",{src:portrait,alt:"Retrato de Neto Santos",width:960,height:1280,decoding:"async"}))),
      h("section",{className:"profile-section","aria-labelledby":"habilidades"},
        h("h2",{id:"habilidades"},"O que faço e estudo"),
        h("ul",{className:"profile-skills"},skills.map(([title,description])=>
          h("li",{key:title},h("h3",null,title),h("p",null,description)))),
        h("p",{className:"profile-certificates"},"Também tenho mais de dez certificados.")),
      h("section",{className:"profile-section","aria-labelledby":"tecnologias"},
        h("h2",{id:"tecnologias"},"Tecnologias e ferramentas"),
        h("ul",{className:"tool-list"},tools.map(([label,icon])=>
          h("li",{key:icon},h("img",{src:"/icones/"+icon+".svg",alt:"",width:36,height:36}),h("span",null,label))))),
      h("section",{className:"profile-goal","aria-labelledby":"objetivo"},
        h("h2",{id:"objetivo"},"Quero seguir em cibersegurança"),
        h("p",null,"Quero aprender como proteger sistemas e dados e levar esse cuidado para o código que escrevo."))));
}

