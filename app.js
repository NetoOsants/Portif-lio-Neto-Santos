const h = React.createElement;
const github = "https://github.com/NetoOsants";
const projects = [
  {
    id: "transagua", name: "Transágua SGOC", area: "Operações de campo",
    intro: "Como acompanhar uma obra a partir do que a equipe registra no dia?",
    summary: "O diário de obra conecta a produção em metros, a presença da equipe e o abastecimento ao acompanhamento de cada contrato.",
    screens: [
      ["visao-geral","Visão geral","A operação em uma tela","O painel reúne campo, supervisão e gestão. O estado das obras fica ao lado dos contratos ativos e dos registros diários recebidos."],
      ["contrato","Contrato","Do consolidado ao contrato","No detalhe da obra MA-3, a equipe compara os 20 metros realizados com a meta de 200 e consulta combustível, ocorrências e diários registrados."],
      ["diario","Diário de obra","O registro começa em campo","Na frente de serviço, a equipe informa metragem, abastecimento e presença por função. Esses dados dão contexto à produção daquele dia."],
      ["justificativa","Abaixo da meta","Quando a produção fica abaixo da meta","A tela pede o motivo da diferença junto à metragem informada. Assim, quem revisa o diário consegue entender o que aconteceu na obra."]
    ]
  },
  {
    id: "adequa", name: "Adequa LGPD", area: "Governança de dados",
    intro: "Como tornar visível o caminho que um dado percorre dentro de um órgão?",
    summary: "O Adequa organiza o cadastro de processos, o mapeamento dos fluxos e o acompanhamento das metas de adequação.",
    screens: [
      ["cadastro","Cadastro","Um inventário que começa pelo processo","O formulário reúne área responsável, titulares, base legal, retenção e compartilhamento. As abas organizam informações de armazenamento, backup e riscos."],
      ["fluxo","Fluxo de dados","O percurso da informação","A ficha do fluxo identifica finalidade, responsáveis, origem e tipos de dados. Com isso, quem revisa o processo pode acompanhar como a informação circula."],
      ["metas","Metas","Do inventário ao acompanhamento","A lista de metas organiza tarefas de migração, cadastro e validação. Os itens descrevem o papel de cada linha de revisão."],
      ["acesso","Acesso","A entrada no sistema","A tela de acesso antecede os espaços de cadastro e acompanhamento. Os valores dos campos foram ocultados nesta apresentação."]
    ]
  }
];

function Photo({screen, ...props}) {
  return h("img", {src:"./telas/" + screen[0] + ".webp", alt:screen[2], ...props});
}
function Hero() {
  const art = React.useRef(null);
  function moveArt(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    art.current.style.setProperty("--x", ((event.clientX - bounds.left) / bounds.width - .5) * 14 + "px");
    art.current.style.setProperty("--y", ((event.clientY - bounds.top) / bounds.height - .5) * 14 + "px");
  }
  return h("section", {className:"hero", "aria-labelledby":"nome"},
    h("div",{className:"intro"},
      h("h1",{id:"nome"},"Neto",h("br"),h("em",null,"Santos.")),
      h("p",{className:"role"},"Estudante de Engenharia de Software"),
      h("p",{className:"lead"},"Projeto sistemas para quem está em campo e para quem precisa dar sentido aos dados. Aqui estão duas formas de transformar rotinas de trabalho em interfaces."),
      h("div",{className:"actions"},h("a",{className:"button",href:"#projetos"},"Explorar projetos"),h("a",{className:"textlink",href:"#sobre"},"Sobre mim"))),
    h("div",{className:"art",ref:art,onPointerMove:moveArt,onPointerLeave:()=>{art.current.style.removeProperty("--x");art.current.style.removeProperty("--y");}},
      h("img",{src:"./orbita.jpg",alt:"",fetchPriority:"high"})));
}

function CaseStudy({project}) {
  const [index, setIndex] = React.useState(0);
  const dialog = React.useRef(null);
  const screen = project.screens[index];
  function advance(offset) {
    setIndex(previous => (previous + offset + project.screens.length) % project.screens.length);
  }
  return h("article", {className:"study " + project.id, id:project.id},
    h("div", {className:"case-head"},
      h("div",null,h("p",{className:"area"},project.area),h("h3",null,project.name)),
      h("div",null,h("p",{className:"question"},project.intro),h("p",{className:"summary"},project.summary))),
    h("div",{className:"exhibit"},
      h("div",{className:"display"},
        h("button",{type:"button",className:"image-button",onClick:()=>dialog.current.showModal(),"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h(Photo,{screen,loading:"lazy"}),h("span",{className:"expand"},"Ampliar ⤢"))),
      h("div",{className:"screen-list",role:"group","aria-label":"Telas de " + project.name},
        project.screens.map((item,i)=>h("button",{type:"button",key:item[0],className:"screen-item","aria-pressed":index===i,onClick:()=>setIndex(i)},
          h(Photo,{screen:item,alt:"",loading:"lazy"}),h("span",null,item[1]))))),
    h("div",{className:"caption","aria-live":"polite"},
      h("span",{className:"counter"},"Tela "+(index+1)+" de "+project.screens.length),
      h("div",null,h("h4",null,screen[2]),h("p",null,screen[3]))),
    h("dialog",{ref:dialog,className:"lightbox","aria-label":"Galeria ampliada de "+project.name,
      onKeyDown:event=>{if(event.key==="ArrowLeft"){event.preventDefault();advance(-1)} if(event.key==="ArrowRight"){event.preventDefault();advance(1)}}},
      h("div",{className:"viewer-bar"},h("strong",null,project.name),h("button",{className:"viewer-button",onClick:()=>dialog.current.close()},"Fechar")),
      h("div",{className:"zoom-image"},h(Photo,{screen,loading:"lazy"})),
      h("div",{className:"viewer-bar"},h("button",{className:"viewer-button",onClick:()=>advance(-1)},"Anterior"),
        h("span",{"aria-live":"polite"},(index+1)+" / 4 · "+screen[1]),h("button",{className:"viewer-button",onClick:()=>advance(1)},"Próxima"))));
}

function Contact() {
  const links = [
    ["E-mail","sneto8358@gmail.com","mailto:sneto8358@gmail.com"],
    ["Telefone","(98) 99243-1819","tel:+5598992431819"],
    ["GitHub","NetoOsants",github]
  ];
  return h("footer",{id:"contato",className:"contact"},
    h("h2",null,"Contato"),
    h("address",null,links.map(([label,value,href])=>h("a",{href,key:label},
      h("span",null,label),h("strong",null,value)))));
}

function App() {
  return h(React.Fragment,null,
    h("a",{className:"skip",href:"#projetos"},"Pular para os projetos"),
    h("header",null,h("a",{className:"monogram",href:"#nome","aria-label":"Neto Santos, início"},"NS"),
      h("nav",{"aria-label":"Principal"},h("a",{href:"#projetos"},"Projetos"),h("a",{href:"#sobre"},"Sobre"),h("a",{href:"#contato"},"Contato"))),
    h("main",null,h(Hero),
      h("section",{id:"projetos","aria-labelledby":"estudos"},
        h("div",{className:"study-nav"},h("h2",{id:"estudos"},"Estudos de caso"),h("nav",{"aria-label":"Ir para um estudo de caso"},
          projects.map(p=>h("a",{key:p.id,href:"#"+p.id},p.name)))),
        projects.map(p=>h(CaseStudy,{key:p.id,project:p})))),
    h("section",{id:"sobre",className:"about"},h("h2",null,"Sobre"),h("p",null,"Sou estudante de Engenharia de Software. Gosto de trabalhar nas duas pontas de um sistema, da lógica que organiza os dados à interface de quem vai usá-los."),
      h("div",null,h("span",{className:"kicker"},"Tecnologias"),h("p",null,"Python · React · HTML · CSS")),h("a",{className:"textlink",href:"#contato"},"Fale comigo")), h(Contact));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
