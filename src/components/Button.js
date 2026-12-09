import {createElement as h} from 'react';
export default function Button({children,...props}) {
  return h('button',{type:'button',className:'rounded-lg border border-solid px-3 py-2 font-semibold theme-button',...props},children);
}