import {createElement as h} from 'react';

export default function Card({children}) {
  return h('article',{className:'repo-card grid items-center gap-3 py-6'},children);
}
