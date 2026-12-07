const h = React.createElement;
const github = "https://github.com/NetoOsants";
const original = github + "/Portif-lio-Neto-Santos";
const projects = [
  {
    name: "Transágua SGOC",
    summary: "Da obra à gestão, um sistema para registrar o que acontece em campo e acompanhar equipes, contratos e combustível.",
    tags: ["Operação de campo", "Gestão"],
    details: "Quem está em campo registra o dia da obra. A supervisão acompanha equipes e ocorrências, e a gestão consulta os contratos. O projeto reúne essas três perspectivas em um só sistema.",
    url: "https://venue-good-56204882.figma.site/",
    link: "Explorar o protótipo",
    image: "./transagua.png"
  },
  {
    name: "Adequa LGPD",
    summary: "Organização de dados de cidadãos maranhenses em um sistema de gestão.",
    tags: ["Gestão de dados"],
    details: "O Adequa LGPD integra meu portfólio de sistemas de gestão. A proposta é apoiar quem precisa organizar os dados dos cidadãos maranhenses no trabalho diário.",
    url: original, link: "Ver apresentação no GitHub"
  },
  {
    name: "Sistema bancário",
    summary: "Três tipos de conta e três regras de fechamento mensal, modelados em Python.",
    tags: ["Python", "POO"],
    details: "Depósitos, saques e histórico ficam na classe Conta. Conta corrente, poupança e investimento implementam suas próprias regras de fechamento. Modelei o cliente separadamente para que ele possa ser titular de várias contas.",
    url: github + "/sistema-bancario-poo-python", link: "Ver código no GitHub"
  }
];

function Tags({ items }) {
  return h("ul", {className:"tags"}, items.map(item => h("li", {key:item}, item)));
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
      h("p",{className:"lead"},"Do registro de uma obra às regras de uma conta bancária, transformo problemas do dia a dia em software."),
      h("div",{className:"actions"},h("a",{className:"button",href:"#projetos"},"Explorar projetos"),h("a",{className:"textlink",href:"#sobre"},"Sobre mim"))),
    h("div",{className:"art",ref:art,onPointerMove:moveArt,onPointerLeave:()=>{art.current.style.removeProperty("--x");art.current.style.removeProperty("--y");}},
      h("img",{src:"./orbita.jpg",alt:"",fetchPriority:"high"})));
}

function Gallery({onOpen}) {
  const [filter, setFilter] = React.useState("Todos");
  const groups = ["Todos", "Gestão", "Python"];
  const visible = projects.filter(project => filter === "Todos" || project.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase())));
  return h("section",{id:"projetos","aria-labelledby":"galeria"},
    h("div",{className:"section-head"},h("h2",{id:"galeria"},"Projetos selecionados"),
      h("div",{className:"filters",role:"group","aria-label":"Filtrar projetos"},groups.map(group =>
        h("button",{key:group,"aria-pressed":group===filter,onClick:()=>setFilter(group)},group)))),
    h("span",{className:"sr",role:"status"},visible.length===1 ? "1 projeto exibido" : visible.length+" projetos exibidos"),
    h("div",{className:"cards"},visible.map(project=>
      h("article",{className:"card",key:project.name},
        h("div",{className:"cover cover-"+projects.indexOf(project),"aria-hidden":true},
          project.image ? h("img",{src:project.image,alt:""}) :
          project===projects[1] ? h("div",{className:"sheets"},h("i"),h("i"),h("i")) :
          h("pre",null,"class Conta:\n    def depositar(self, valor):\n        self.saldo += valor")),
        h("div",{className:"body"},h(Tags,{items:project.tags}),h("h3",null,project.name),
          h("p",null,project.summary),h("button",{className:"textlink",onClick:()=>onOpen(project),"aria-label":"Ver detalhes de "+project.name},"Ver detalhes"))))));
}
function ProjectDialog({ project, onClose }) {
  const ref = React.useRef(null);
  React.useEffect(() => { ref.current.showModal(); }, []);
  return h("dialog", {ref, onClose, "aria-labelledby":"detail-title"},
    h("button", {className:"close", onClick:()=>ref.current.close()}, "Fechar"),
    h("h2",{id:"detail-title"},project.name),h(Tags,{items:project.tags}),
    h("p",null,project.details),
    project.image && h("img",{className:"screen",src:project.image,alt:"Captura da página do Transágua no portfólio original"}),
    h("a",{className:"button",href:project.url},project.link));
}

function App() {
  const [selected, select] = React.useState(null);
  return h(React.Fragment,null,
    h("a",{className:"skip",href:"#projetos"},"Pular para os projetos"),
    h("header",null,h("a",{className:"monogram",href:"#nome","aria-label":"Neto Santos, início"},"NS"),
      h("nav",{"aria-label":"Principal"},h("a",{href:"#projetos"},"Projetos"),h("a",{href:"#sobre"},"Sobre"))),
    h("main",null,h(Hero),h(Gallery,{onOpen:select})),
    h("footer",{id:"sobre"},h("h2",null,"Sobre"),h("p",null,"Sou estudante de Engenharia de Software. Gosto de trabalhar nas duas pontas de um sistema, da lógica que organiza os dados à interface de quem vai usá-los."),
      h("div",null,h("span",{className:"kicker"},"Tecnologias"),h("p",null,"Python · React · HTML · CSS")),h("a",{className:"textlink",href:github},"Meu GitHub")),
    selected && h(ProjectDialog,{project:selected,onClose:()=>select(null)}));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));


