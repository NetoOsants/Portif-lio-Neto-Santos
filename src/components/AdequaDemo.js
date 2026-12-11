import {createElement as h, useRef, useState} from 'react';

const sections = [
  {
    id:'processo', name:'Dados do processo', detail:'Identificação do processo e dos dados que ele trata.',
    fields:[['Processo','Atendimento a solicitações'],['Área','Equipe de atendimento'],['Dados coletados','Solicitação e meio de retorno']],
  },
  {
    id:'armazenamento', name:'Armazenamento', detail:'Onde os registros ficam e quem pode consultá-los.',
    fields:[['Local','Ambiente interno'],['Formato','Registro digital'],['Acesso','Equipe responsável']],
  },
  {
    id:'backup', name:'Backup', detail:'Informações sobre as cópias de segurança do processo.',
    fields:[['Frequência','Diária'],['Responsável','Equipe de TI'],['Restauração','Verificação periódica']],
  },
  {
    id:'riscos', name:'Riscos', detail:'Pontos de atenção e ações para reduzir a exposição dos dados.',
    fields:[['Ponto de atenção','Acesso indevido'],['Medida','Controle de acesso por função'],['Revisão','Equipe responsável pelo processo']],
  },
];

export default function AdequaDemo() {
  const [active, setActive] = useState(0);
  const buttons = useRef([]);

  function handleKeys(event, index) {
    const last = sections.length - 1;
    let destination;
    switch (event.key) {
      case 'ArrowRight':
        destination = index === last ? 0 : index + 1;
        break;
      case 'ArrowLeft':
        destination = index === 0 ? last : index - 1;
        break;
      case 'Home':
        destination = 0;
        break;
      case 'End':
        destination = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(destination);
    buttons.current[destination].focus();
  }

  return h('section', {className:'adequa-demo', id:'adequa-demo', 'aria-labelledby':'adequa-demo-title'},
    h('div', {className:'adequa-demo-head'},
      h('h4', {id:'adequa-demo-title'}, 'Explore um cadastro'),
      h('p', {className:'demo-label'}, 'Dados de exemplo')),
    h('div', {className:'adequa-demo-tabs',role:'tablist','aria-label':'Abas do cadastro de exemplo'}, sections.map((section,index)=>
      h('button', {type:'button',role:'tab',key:section.id,id:`adequa-tab-${section.id}`,
        'aria-controls':`adequa-panel-${section.id}`,'aria-selected':index===active,tabIndex:index===active ? 0 : -1,
        ref:node=>{buttons.current[index]=node;},onClick:()=>setActive(index),onKeyDown:event=>handleKeys(event,index)},section.name))),
    sections.map((section,index)=>h('div', {className:'adequa-demo-panel',id:`adequa-panel-${section.id}`,
      key:section.id,role:'tabpanel','aria-labelledby':`adequa-tab-${section.id}`,hidden:index!==active,tabIndex:0},
      h('p', null, section.detail),
      h('dl', {className:'adequa-demo-fields'},section.fields.map(([name,value])=>
        h('div',{key:name},h('dt',null,name),h('dd',null,value)))))));
}
