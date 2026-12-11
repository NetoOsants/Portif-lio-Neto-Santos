import {createElement as h} from 'react';
export default function Contact() {
  const links = [
    ["E-mail","sneto8358@gmail.com","mailto:sneto8358@gmail.com"],
    ["Telefone","(98) 99243-1819","tel:+5598992431819"],
    ["GitHub","NetoOsants","https://github.com/NetoOsants"]
  ];
  return h("footer",{id:"contato",className:"site-end contact"},
    h("h2",null,"Contato"),
    h("address",null,links.map(([label,value,href])=>h("a",{href,key:label},
      h("span",{className:"contact-label"},label),h("strong",null,value),h("span",{"aria-hidden":true},"↗")))));
}
