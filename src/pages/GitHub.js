import {createElement as h} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {useRepositories} from '../hooks/useRepositories';
import Button from '../components/Button';
import CurveStudy from '../components/CurveStudy';
import Card from '../components/Card';

const profile='https://github.com/NetoOsants';
const notes = {
  'Portif-lio-Neto-Santos':['Código deste portfólio','As formas em Canvas, as galerias e as demonstrações do Transágua e do Adequa.'],
  'entregavel-8-semana-15-16':['Catálogo React Pro','Um catálogo conectado à PokeAPI, com rotas e preferência de tema salva no navegador.'],
  'entregavel-7-semana-14':['Arquitetura de um app React','Organização das páginas, componentes e serviços com React Router e Context.'],
  'entregavel-6-semana-13':['Busca com a PokeAPI','Uma consulta com estados para carregamento, erro e resultado não encontrado.'],
  'entregavel-5-semana-12':['Navegação com React Router','Rotas dinâmicas que abrem os detalhes de cada item pelo identificador na URL.'],
  'entregavel-4-semana-11-final':['Gerenciador de tarefas','Formulário, lista e contador com estado compartilhado entre componentes.'],
};
const fallback=Object.keys(notes).map(name=>({id:name,name,html_url:profile+'/'+name}));
const date=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'});

function Repository({repo}) {
  const [title,description]=notes[repo.name] || [repo.name,repo.description];
  return h(Card,null,
    h('div',null,
      h('h3',null,h('a',{href:repo.html_url},title)),
      h('span',{className:'repo-name'},repo.name)),
    h('p',null,description || repo.language || 'Repositório público'),
    h('div',{className:'repo-foot'},
      Number.isFinite(Date.parse(repo.updated_at)) && h('time',{dateTime:repo.updated_at},date.format(new Date(repo.updated_at))),
      h(ArrowUpRight,{size:24})));
}

export default function GitHub() {
  const {status,repos,retry}=useRepositories();
  const failed=status==='error';
  const list=failed ? fallback : repos;
  return h('main',{id:'conteudo',className:'repo-page'},
    h('section',{className:'repo-intro','aria-labelledby':'git-title'},
      h('div',null,
        h('h1',{id:'git-title'},'GitHub'),
        h('a',{className:'account-link',href:profile},'@NetoOsants',h(ArrowUpRight,{size:23})),
        h('h2',null,'Por dentro do ',h('em',null,'nó azul')),
        h('p',null,'O desenho da página inicial começa com uma curva. Uso seno e cosseno para calcular os pontos e desenho um anel em cada um deles.'),
        h('p',null,'Reduza o número de pontos para enxergar cada anel. Depois aumente até a curva ganhar volume.'),
        h('a',{className:'ink-link',href:profile+'/Portif-lio-Neto-Santos/blob/main/src/components/Knot.js'},
          'Abrir Knot.js',h(ArrowUpRight,{size:18}))),
      h(CurveStudy)),
    h('section',{'aria-labelledby':'repos-title',className:'repo-index','aria-live':'polite'},
      h('h2',{id:'repos-title'},failed?'Repositórios':'Repositórios recentes'),
      status==='loading' ? h('p',{className:'lead'},'Consultando o GitHub…') :
      list.length ? list.map(repo=>h(Repository,{key:repo.id,repo})) : h('p',null,'Nenhum repositório público disponível.'),
      failed && h('div',{className:'repo-error'},
        h('p',null,'Não consegui atualizar a lista. Enquanto isso, você pode abrir estes seis projetos.'),
        h(Button,{onClick:retry},'Tentar de novo'))));
}
