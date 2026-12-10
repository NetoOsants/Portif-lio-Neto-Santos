import React, {createElement as h} from 'react';
import {Link} from 'react-router-dom';
import portrait from '../assets/neto-santos.jpeg';
const highlights = [
  ["Formação","CEUMA","Engenharia de Software"],
  ["Experiência","2 projetos","Desenvolvidos para empresas"],
  ["Certificados","10+","Obtidos até agora"]
];

const skills = [
  ["Front-end","Desenvolvo interfaces para a web com HTML, CSS, JavaScript e React."],
  ["UX/UI e design de interfaces","Uso o Figma para desenhar telas e protótipos, pensando na navegação e nas tarefas de quem vai usar o sistema."],
  ["Visão computacional","Trabalho com Python e aprofundo meus estudos em visão computacional e deep learning."],
  ["Análise de dados","Concluí um curso de análise de dados e uso Python para estudar e explorar dados."]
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
          h("p",{className:"profile-lead"},"Sou Neto Santos, estudante de Engenharia de Software na Universidade CEUMA. Gosto de entender como as pessoas trabalham e usar isso para desenhar interfaces que façam sentido na prática."),
          h(Link,{className:"profile-link",to:"/#projetos"},"Conhecer meus projetos")),
        h("figure",{className:"profile-portrait"},
          h("img",{src:portrait,alt:"Retrato de Neto Santos",width:960,height:1280,decoding:"async"})),
        h("dl",{className:"profile-highlights"},highlights.map(([label,value,detail])=>
          h("div",{key:label},
            h("dt",null,label),
            h("dd",null,h("strong",null,value),h("span",null,detail)))))),
      h("section",{className:"profile-section","aria-labelledby":"habilidades"},
        h("h2",{id:"habilidades"},"Habilidades e estudos"),
        h("ul",{className:"profile-skills"},skills.map(([title,description])=>
          h("li",{key:title},h("h3",null,title),h("p",null,description))))),
      h("section",{className:"profile-section","aria-labelledby":"tecnologias"},
        h("h2",{id:"tecnologias"},"Tecnologias e ferramentas"),
        h("ul",{className:"tool-list"},tools.map(([label,icon])=>
          h("li",{key:icon},h("img",{src:"/icones/"+icon+".svg",alt:"",width:36,height:36}),h("span",null,label))))),
      h("section",{className:"profile-goal","aria-labelledby":"objetivo"},
        h("h2",{id:"objetivo"},"Objetivo profissional"),
        h("p",null,"Meu sonho é trabalhar com cibersegurança. Quero aprender a proteger sistemas e dados e aplicar esse conhecimento desde o desenvolvimento de um projeto."))));
}

