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
  const lastSpark = React.useRef(0);

  function throwSparks(event, count) {
    const art = event.currentTarget;
    const bounds = art.getBoundingClientRect();
    const layer = art.querySelector(".art-sparks");

    for (let i = 0; i < count; i++) {
      const spark = document.createElement("span");
      const angle = (i / count + Math.random() * 0.35) * Math.PI * 2;
      const distance = count === 1 ? 18 : 45 + Math.random() * 90;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      spark.className = "spark";
      spark.style.left = event.clientX - bounds.left + "px";
      spark.style.top = event.clientY - bounds.top + "px";
      spark.style.setProperty("--spark-color", i % 2 ? "#b3aaff" : "#ffb38d");
      layer.append(spark);
      const movement = spark.animate([
        { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
        { opacity: 0, transform: "translate(" + x + "px, " + y + "px) scale(.18)" }
      ], { duration: count === 1 ? 490 : 720, easing: "ease-out" });
      movement.finished.then(() => spark.remove(), () => spark.remove());
    }
  }

  function moveArt(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const art = event.currentTarget;
    const bounds = art.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    art.style.setProperty("--turn-x", (0.5 - y) * 18 + "deg");
    art.style.setProperty("--turn-y", (x - 0.5) * 21 + "deg");
    art.style.setProperty("--light-x", x * 100 + "%");
    art.style.setProperty("--light-y", y * 100 + "%");
    if (event.timeStamp - lastSpark.current >= 24) {
      throwSparks(event, 1);
      lastSpark.current = event.timeStamp;
    }
  }
  function tapArt(event) {
    if (event.button !== 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    throwSparks(event, 12);
  }
  function resetArt(event) {
    const art = event.currentTarget;
    for (const property of ["--turn-x", "--turn-y", "--light-x", "--light-y"]) {
      art.style.removeProperty(property);
    }
  }
  return h("section", {className:"hero", "aria-labelledby":"nome"},
    h("div",{className:"intro"},
      h("h1",{id:"nome"},"Neto",h("br"),h("em",null,"Santos.")),
      h("p",{className:"role"},"Estudante de Engenharia de Software"),
      h("p",{className:"lead"},"Projeto sistemas para quem está em campo e para quem precisa dar sentido aos dados. Aqui estão duas formas de transformar rotinas de trabalho em interfaces."),
      h("div",{className:"actions"},h("a",{className:"button",href:"#projetos"},"Explorar projetos"),h("a",{className:"textlink",href:"#sobre"},"Sobre mim"))),
    h("div",{className:"art",onPointerMove:moveArt,onPointerLeave:resetArt,onPointerDown:tapArt},
      h("img",{src:"./orbita.jpg",alt:"",fetchPriority:"high"}),
      h("div",{className:"orbit orbit-a","aria-hidden":true}),
      h("div",{className:"orbit orbit-b","aria-hidden":true}),
      h("div",{className:"art-sparks","aria-hidden":true})));
}

function ProjectStage({project}) {
  const stage = React.useRef(null);
  const canvas = React.useRef(null);
  const water = React.useRef(null);
  const isWater = project.id === "transagua";

  React.useEffect(() => {
    const element = stage.current;
    const surface = canvas.current ? createWaterSurface(canvas.current) : null;
    water.current = surface;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.27 && !element.classList.contains("stage-in-view")) {
        element.classList.add("stage-in-view");
        surface?.enter();
      } else if (!entry.isIntersecting) {
        element.classList.remove("stage-in-view");
        surface?.stop();
      }
    }, { threshold: [0, 0.27] });
    observer.observe(element);
    return () => {
      observer.disconnect();
      surface?.destroy();
      water.current = null;
    };
  }, []);

  function rippleAtPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    water.current?.ripple(
      (event.clientX - bounds.left) / bounds.width,
      (event.clientY - bounds.top) / bounds.height,
      event.type === "pointerdown" ? 1.15 : 0.52
    );
  }

  return h("div", {ref:stage, className:"project-stage"},
    isWater
      ? h("div", {className:"stage-art water-art", "aria-hidden":true,
          onPointerDown:rippleAtPointer,
          onPointerMove:event=>{if(event.pointerType==="mouse") rippleAtPointer(event);}},
          h("img",{className:"water-image",src:"./agua.webp",alt:"",loading:"lazy"}),
          h("canvas",{className:"water-canvas",ref:canvas}))
      : h("div",{className:"stage-art data-art","aria-hidden":true},
          h("div",{className:"flow-traces"},h("i"),h("i"),h("i")),
          h("div",{className:"flow-nodes"},Array.from({length:6},(_,index)=>
            h("i",{key:index,style:{"--node":index}})))),
    h("div",{className:"stage-copy"},
      h("p",{className:"area"},project.area),
      h("h3",{id:project.id+"-titulo"},project.name),
      h("p",{className:"question"},project.intro),
      h("div",{className:"stage-actions"},
        h("a",{className:"project-button",href:"#"+project.id+"-telas"},"Ver telas do projeto"),
        isWater && h("button",{type:"button",className:"ripple-button",
          onClick:()=>water.current?.ripple(0.75,0.63,1.15)},"Criar ondas"))));
}

function CaseStudy({project, nextProject}) {
  const [index, setIndex] = React.useState(0);
  const dialog = React.useRef(null);
  const touchStart = React.useRef(null);
  const swiped = React.useRef(false);
  const screen = project.screens[index];
  function advance(offset) {
    setIndex(previous => (previous + offset + project.screens.length) % project.screens.length);
  }
  function startSwipe(event) {
    swiped.current = false;
    touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
  }
  function endSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length > 0) return;
    const end = event.changedTouches[0];
    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) < 45 || Math.abs(horizontal) <= Math.abs(vertical) * 1.25) return;
    swiped.current = true;
    advance(horizontal < 0 ? 1 : -1);
  }
  function openGallery(event) {
    if (swiped.current && event.detail !== 0) {
      swiped.current = false;
      return;
    }
    dialog.current.showModal();
  }
  return h("article", {className:"study " + project.id, id:project.id, "aria-labelledby":project.id+"-titulo"},
    h(ProjectStage,{project}),
    h("section",{className:"project-gallery",id:project.id+"-telas","aria-labelledby":project.id+"-galeria"},
    h("div",{className:"gallery-heading"},
      h("h4",{id:project.id+"-galeria"},"Telas do "+project.name),
      h("p",{className:"summary"},project.summary)),
    h("div",{className:"exhibit"},
      h("div",{className:"display",onTouchStart:startSwipe,onTouchEnd:endSwipe,
        onTouchCancel:()=>{touchStart.current=null;},
        onPointerDown:event=>{if(event.pointerType==="mouse") swiped.current=false;}},
        h("button",{type:"button",className:"image-button",onClick:openGallery,"aria-label":"Ampliar " + screen[1] + " de " + project.name},
          h(Photo,{key:screen[0],screen,decoding:"async"}),h("span",{className:"expand"},"Ampliar ⤢"))),
      h("div",{className:"screen-list",role:"group","aria-label":"Telas de " + project.name},
        project.screens.map((item,i)=>h("button",{type:"button",key:item[0],className:"screen-item","aria-pressed":index===i,onClick:()=>setIndex(i)},
          h(Photo,{screen:item,alt:"",loading:"lazy"}),h("span",null,item[1]))))),
    h("p",{className:"swipe-hint"},"Deslize a imagem para trocar de tela"),
    h("div",{className:"caption","aria-live":"polite"},
      h("span",{className:"counter"},"Tela "+(index+1)+" de "+project.screens.length),
      h("div",{key:screen[0],className:"caption-content"},h("h5",null,screen[2]),h("p",null,screen[3])))),
    nextProject && h("a",{className:"next-project",href:"#"+nextProject.id},
      h("span",null,"Próximo estudo"),h("strong",null,nextProject.name)),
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
  const main = React.useRef(null);
  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.16});

    main.current.querySelectorAll(".gallery-heading, .exhibit").forEach(element => observer.observe(element));
    const anchor = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({behavior:"instant"});
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(anchor);
    };
  }, []);

  return h(React.Fragment,null,
    h("a",{className:"skip",href:"#projetos"},"Pular para os projetos"),
    h("header",null,h("a",{className:"monogram",href:"#nome","aria-label":"Neto Santos, início"},"NS"),
      h("nav",{"aria-label":"Principal"},h("a",{href:"#projetos"},"Projetos"),h("a",{href:"#sobre"},"Sobre"),h("a",{href:"#contato"},"Contato"))),
    h("main",{ref:main},h(Hero),
      h("section",{id:"projetos","aria-labelledby":"estudos"},
        h("div",{className:"study-nav"},h("h2",{id:"estudos"},"Estudos de caso"),h("nav",{"aria-label":"Ir para um estudo de caso"},
          projects.map(p=>h("a",{key:p.id,href:"#"+p.id},p.name)))),
        projects.map((project,index)=>h(CaseStudy,{key:project.id,project,nextProject:projects[index+1]})))),
    h("section",{id:"sobre",className:"about"},h("h2",null,"Sobre"),h("p",null,"Sou estudante de Engenharia de Software. Gosto de trabalhar nas duas pontas de um sistema, da lógica que organiza os dados à interface de quem vai usá-los."),
      h("div",null,h("span",{className:"kicker"},"Tecnologias"),h("p",null,"Python · React · HTML · CSS")),h("a",{className:"textlink",href:"#contato"},"Fale comigo")), h(Contact));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
