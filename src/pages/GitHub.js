import {createElement as h} from 'react';
import {ArrowUpRight, FolderGit2, GitBranch} from 'lucide-react';
import {useRepositories} from '../hooks/useRepositories';
import Button from '../components/Button';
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

// Decorative branches, independent of activity in the API.
function BranchArt() {
  const paths=[
    'M0 126H520',
    'M72 126C135 126 110 47 181 47H310C388 47 355 126 430 126',
    'M152 126C215 126 187 201 265 201H495',
    'M246 47C322 47 268 94 352 94H520',
  ];
  return h('svg',{className:'branch-art',viewBox:'0 0 520 248','aria-hidden':true,fill:'none',strokeWidth:2},
    paths.map((d,i)=>h('g',{key:i},h('path',{d}),h('path',{d,className:'branch-flash',pathLength:100,style:{animationDelay:i*.24+'s'}}))),
    [[72,126],[152,126],[250,126],[430,126],[181,47],[246,47],[310,47],[265,201],[370,201],[424,94]].map(([cx,cy],i)=>
      h('circle',{key:i,cx,cy,r:i===2?12:7,strokeWidth:3})));
}

function Repository({repo}) {
  const [title,description]=notes[repo.name] || [repo.name,repo.description];
  return h(Card,null,
    h('div',{className:'repo-meta'},h(FolderGit2,{size:21}),repo.name),
    h('h2',null,h('a',{href:repo.html_url},title,h(ArrowUpRight,{size:21}))),
    description && h('p',null,description),
    h('div',{className:'repo-foot'},
      h('span',null,repo.language || (notes[repo.name]?'JavaScript':'Código')),
      repo.updated_at && h('time',{dateTime:repo.updated_at},'Atualizado em '+date.format(new Date(repo.updated_at)))));
}

export default function GitHub() {
  const {status,repos,retry}=useRepositories();
  const failed=status==='error';
  const list=failed ? fallback : repos;
  return h('main',{id:'conteudo',className:'repo-page'},
    h('div',{className:'repo-intro'},
      h('div',null,
        h('p',{className:'section-kicker'},h(GitBranch,{size:18}),'NetoOsants'),
        h('h1',null,'Meu GitHub',h('span',null,'.')),
        h('p',{className:'lead'},'Do primeiro contador de tarefas às animações deste portfólio, aqui estão alguns dos meus projetos em React.'),
        h('a',{className:'profile-link',href:profile},'Ver perfil no GitHub',h(ArrowUpRight,{size:19}))),
      h(BranchArt)),
    h('section',{'aria-labelledby':'repos-title','aria-live':'polite'},
      h('h2',{id:'repos-title'},failed?'Seleção de projetos':'Repositórios recentes'),
      failed && h('div',{className:'repo-error'},
        h('p',null,'A consulta ao GitHub falhou. Estes links foram salvos no portfólio.'),
        h(Button,{onClick:retry},'Tentar de novo')),
      status==='loading' ? h('p',{className:'lead'},'Consultando o GitHub…') :
      list.length ? h('div',{className:'mt-8 grid gap-4 md:grid-cols-2'},
        list.map(repo=>h(Repository,{key:repo.id,repo}))) : h('p',null,'Nenhum repositório público disponível.')));
}
