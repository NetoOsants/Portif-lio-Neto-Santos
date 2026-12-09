import {createElement as h} from 'react';
export default function Card({children}) {
  return h('article',{className:'repo-card rounded-xl border border-solid p-5 flex flex-col gap-2'},children);
}