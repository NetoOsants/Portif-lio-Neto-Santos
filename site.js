const h = React.createElement;

function SiteHeader({profile = false}) {
  const home = profile ? "./index.html" : "";
  return h("header",null,
    h("a",{className:"monogram",href:home+"#nome","aria-label":"Neto Santos, início"},"NS"),
    h("nav",{"aria-label":"Principal"},
      h("a",{href:home+"#projetos"},"Projetos"),
      h("a",{href:"./sobre.html","aria-current":profile ? "page" : undefined},"Sobre mim"),
      h("a",{href:"#contato"},"Contato")));
}

function Contact() {
  const links = [
    ["E-mail","sneto8358@gmail.com","mailto:sneto8358@gmail.com"],
    ["Telefone","(98) 99243-1819","tel:+5598992431819"],
    ["GitHub","NetoOsants","https://github.com/NetoOsants"]
  ];
  return h("footer",{id:"contato",className:"site-end contact"},
    h("h2",null,"Contato"),
    h("address",null,links.map(([label,value,href])=>h("a",{href,key:label},
      h("span",null,label),h("strong",null,value)))));
}
