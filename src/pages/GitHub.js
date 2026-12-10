import {createElement as h} from 'react';
import {useRepositories} from '../hooks/useRepositories';
import Button from '../components/Button';
import Card from '../components/Card';

export default function GitHub() {
  const {status,repos,retry} = useRepositories();
  return h('main',{id:'conteudo',className:'repo-page'},
    h('h1',null,'Meu GitHub'),
    h('p',{className:'lead'},'Aqui estão os repositórios públicos que atualizei mais recentemente.'),
    h('a',{className:'profile-link',href:'https://github.com/NetoOsants'},'Ver todos no GitHub ↗'),
    h('section',{'aria-label':'Repositórios','aria-live':'polite',className:'mt-8 grid gap-4 md:grid-cols-2'},
      status === 'loading' && h('p',null,'Consultando o GitHub…'),
      status === 'error' && h('div',null,h('p',null,'O GitHub está indisponível no momento.'),h(Button,{onClick:retry},'Tentar de novo')),
      status === 'ready' && (repos.length ? repos.map(repo => h(Card,{key:repo.id},
        h('h2',null,h('a',{href:repo.html_url},repo.name === 'Portif-lio-Neto-Santos' ? 'Código deste portfólio' : repo.name)),
        repo.description && h('p',null,repo.description),
        h('small',null,repo.language || 'Linguagem não informada'))):h('p',null,'Nenhum repositório público disponível.'))));
}
