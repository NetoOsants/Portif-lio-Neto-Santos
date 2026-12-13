import {createElement as h} from 'react';

const tools = [
  ['HTML','html5'], ['CSS','css3'], ['JavaScript','javascript'],
  ['React','react'], ['Python','python'], ['Figma','figma'],
];

export default function Tools() {
  return h('ul',{className:'tool-list','aria-label':'Tecnologias e ferramentas'},
    tools.map(([name,icon],index)=>h('li',{key:icon,style:{'--order':index}},
      h('img',{src:'/icones/'+icon+'.svg',alt:'',width:32,height:32}),
      name)));
}
