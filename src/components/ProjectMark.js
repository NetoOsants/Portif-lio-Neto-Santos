import {createElement as h} from 'react';

const drop = 'M24 3C21 10 9 21 9 30a15 15 0 0 0 30 0C39 21 27 10 24 3Z';

export default function ProjectMark({water}) {
  const paths=water ? [
    h('clipPath',{id:'drop-outline',key:'clip'},h('path',{d:drop})),
    h('g',{key:'level',clipPath:'url(#drop-outline)'},
      h('path',{className:'fill-water',stroke:'none',fill:'currentColor',
        d:'M0 27 Q6 21 12 27 T24 27 T36 27 T48 27 T60 27 T72 27 V55 H0Z'})),
    h('path',{key:'line',d:drop}),
  ] : [
    h('path',{key:'shield',d:'M24 4C19 8 12 10 7 11v12c0 11 9 18 17 22 8-4 17-11 17-22V11C36 10 29 8 24 4Z'}),
    h('path',{key:'check',className:'review-check',pathLength:1,d:'m16 24 6 6 11-13'}),
  ];
  return h('svg',{className:'project-mark',viewBox:'0 0 48 48',fill:'none',stroke:'currentColor',
    strokeLinecap:'round',strokeLinejoin:'round',strokeWidth:2.6,'aria-hidden':true},paths);
}
