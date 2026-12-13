import {createElement as h} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, CodeXml, PenTool, ScanEye, ChartNoAxesColumn, ShieldCheck} from 'lucide-react';
import Tools from '../components/Tools';
import portrait from '../assets/neto-santos.jpeg';

const skills = [
  [CodeXml,'Front-end','No Transágua, programei o painel de obras, a consulta de contratos e o formulário que a equipe preenche em campo.','/#transagua'],
  [PenTool,'UX e interfaces','Uso o Figma para planejar a navegação. No Adequa, trabalhei em telas que separam o cadastro e a revisão dos dados por assunto.','/#adequa'],
  [ScanEye,'Visão computacional','Estudo como usar Python e deep learning para reconhecer padrões em imagens.'],
  [ChartNoAxesColumn,'Análise de dados','Concluí um curso de análise de dados e uso Python para explorar conjuntos de dados e comparar resultados.'],
];

function Portrait() {
  return h('figure',{className:'profile-portrait'},
    h('svg',{viewBox:'0 0 500 500','aria-hidden':true},
      Array.from({length:32},(_,i)=>h('ellipse',{key:i,cx:250,cy:250,rx:241,ry:185,
        transform:'rotate('+i*5.625+' 250 250)'}))),
    h('img',{src:portrait,alt:'Neto Santos',width:960,height:1280}));
}

export default function About() {
  return h('main',{id:'perfil'},
    h('section',{className:'profile-intro','aria-labelledby':'perfil-titulo'},
      h('div',{className:'profile-description'},
        h('p',{className:'section-kicker'},'Sobre mim'),
        h('h1',{id:'perfil-titulo'},'Sou o Neto',h('span',null,'.')),
        h('p',{className:'profile-lead'},'Estudo Engenharia de Software no CEUMA e desenvolvo interfaces para a web.'),
        h('p',{className:'profile-note'},'Gosto de trabalhar nos detalhes de um formulário. Quando alguém informa a produção do dia, por exemplo, a própria tela pode mostrar quanto falta para a meta e quando é preciso explicar o resultado.'),
        h('div',{className:'profile-facts'},
          h(Link,{to:'/#projetos'},h('strong',null,'02'),'Projetos para empresas',h(ArrowUpRight,{size:17})),
          h('p',null,h('strong',null,'10+'),'Certificados'))),
      h(Portrait)),
    h('section',{className:'profile-section practice','aria-labelledby':'habilidades'},
      h('div',null,h('p',{className:'section-kicker'},'Na prática'),
        h('h2',{id:'habilidades'},'O que faço',h('br'),' e estudo',h('span',null,'.'))),
      h('ul',{className:'skills-list'},skills.map(([Icon,title,info,href])=>
        h('li',{key:title},h(Icon,{size:26,strokeWidth:1.6}),
          h('div',null,h('h3',null,href?h(Link,{to:href},title,h(ArrowUpRight,{size:18})):title),h('p',null,info)))))),
    h(Tools),
    h('section',{className:'profile-section ambition','aria-labelledby':'objetivo'},
      h(ShieldCheck,{size:56,strokeWidth:1.25}),
      h('div',null,h('p',{className:'section-kicker'},'Próximo passo'),
        h('h2',{id:'objetivo'},'Cibersegurança'),
        h('p',null,'Quero trabalhar com segurança e entender melhor como proteger os dados que passam pelas interfaces que desenvolvo.'))));
}
