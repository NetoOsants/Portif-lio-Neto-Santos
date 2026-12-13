import {createElement as h} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import Tools from '../components/Tools';
import portrait from '../assets/neto-santos.jpeg';

function ProjectLink({to,children}) {
  return h(Link,{to,className:'ink-link'},children,h(ArrowUpRight,{size:18}));
}

export default function About() {
  return h('main',{id:'perfil'},
    h('section',{className:'profile-intro','aria-labelledby':'perfil-titulo'},
      h('div',{className:'profile-description'},
        h('h1',{id:'perfil-titulo'},'Neto ',h('em',null,'Santos')),
        h('p',{className:'profession'},'Desenvolvedor front-end'),
        h('p',null,'Estudo Engenharia de Software no CEUMA. Desenvolvi o front-end de dois sistemas para empresas. No Transágua, trabalhei com o registro diário das obras. No Adequa, com o cadastro de processos que envolvem dados pessoais.'),
        h('p',null,'Uso o Figma para organizar as telas. Quando passo para o código, presto atenção no que acontece quando alguém muda um valor ou precisa corrigir um erro.'),
        h(ProjectLink,{to:'/#projetos'},'Ver meus projetos')),
      h('figure',{className:'profile-portrait'},
        h('img',{src:portrait,alt:'Retrato de Neto Santos',width:960,height:1280}))),
    h('section',{className:'profile-section field-notes','aria-labelledby':'pratica'},
      h('h2',{id:'pratica'},'Decisões ',h('em',null,'de interface')),
      h('div',null,
        h('article',null,
          h('h3',null,'Quando pedir uma justificativa?'),
          h('p',null,'No Transágua, a equipe já precisa informar a metragem, o abastecimento e quem trabalhou naquele dia. O campo de justificativa só aparece quando a produção fica abaixo da meta. Na demonstração, experimente registrar 5 metros.'),
          h(ProjectLink,{to:'/#diario-demo'},'Testar o diário do Transágua')),
        h('article',null,
          h('h3',null,'Como revisar o acesso aos dados?'),
          h('p',null,'No Adequa, quem revisa um processo pode precisar conferir o acesso aos dados sem reler todo o cadastro. A aba Riscos reúne o problema e a medida de controle na mesma tela.'),
          h(ProjectLink,{to:'/#adequa-demo'},'Explorar o cadastro do Adequa')))),
    h(Tools),
    h('section',{className:'profile-section studies','aria-labelledby':'estudos'},
      h('h2',{id:'estudos'},'Além do ',h('em',null,'front-end')),
      h('div',null,
        h('p',null,'Estudo visão computacional e deep learning com Python. Tenho mais de dez certificados e concluí um curso de análise de dados.'),
        h('p',null,'Quero seguir carreira em cibersegurança. Tenho interesse especial em controle de acesso, para que cada pessoa veja apenas os dados de que precisa.'))));
}
