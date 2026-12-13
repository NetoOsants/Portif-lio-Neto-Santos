import {createElement as h,Fragment,useContext,useEffect,useRef} from 'react';
import {flushSync} from 'react-dom';
import {NavLink,Outlet,useLocation} from 'react-router-dom';
import {ThemeContext} from '../contexts/ThemeContext';
import Button from './Button';
import Contact from './Contact';
export default function Layout() {
  const {theme,toggleTheme} = useContext(ThemeContext);
  const {pathname,hash} = useLocation();
  const previous = useRef(pathname);
  const transition = useRef(null);
  function changeTheme(event) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggleTheme();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    transition.current?.skipTransition();
    const next = document.startViewTransition(()=>flushSync(toggleTheme));
    transition.current=next;
    next.ready.then(()=>{
      document.documentElement.animate(
        [0,radius].map(r=>({clipPath:`circle(${r}px at ${x}px ${y}px)`})),
        {duration:510,easing:'cubic-bezier(.26,.65,.25,1)',pseudoElement:'::view-transition-new(root)'}
      );
    },()=>{ /* A second click may skip the snapshot. */ });
  }
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px -6%'});
    const sections=document.querySelectorAll('.study, .profile-section, .site-end, .tool-list');
    sections.forEach(section=>observer.observe(section));
    return ()=>observer.disconnect();
  },[pathname]);
  useEffect(() => {
    document.title = ({'/':'Projetos','/sobre':'Sobre mim','/github':'Meu GitHub'}[pathname] || 'Portfólio') + ' | Neto Santos';
    if (previous.current !== pathname) {
      document.getElementById('principal').focus({preventScroll:true});
      previous.current = pathname;
    }
    if (!hash) window.scrollTo({top:0, behavior:'instant'});
  },[pathname,hash]);
  return h(Fragment,null,
    h('a',{className:'skip',href:'#principal'},'Pular para o conteúdo'),
    h('header',{id:'inicio'},h(NavLink,{to:'/',className:'monogram','aria-label':'Neto Santos, início'},'NS',h('span',{'aria-hidden':true},'.')),
      h('nav',{'aria-label':'Principal'},
        pathname === '/' ? h('a',{href:'#projetos','aria-current':'page'},'Projetos') : h(NavLink,{to:'/#projetos'},'Projetos'),
        h(NavLink,{to:'/sobre'},'Sobre mim'),
        h(NavLink,{to:'/github'},'GitHub'),h('a',{href:'#contato'},'Contato')),
      h(Button,{onClick:changeTheme},
        h('svg',{width:19,height:19,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round','aria-hidden':true},
          h('path',{d:theme==='claro'?'M21 13A9 9 0 0 1 11 3A9 9 0 1 0 21 13Z':'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4'})),
        theme==='claro' ? 'Tema escuro' : 'Tema claro')),
    h('div',{id:'principal',tabIndex:-1,className:'page-content',key:pathname,'data-page':pathname},h(Outlet)),
    h(Contact));
}
