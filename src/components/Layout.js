import {createElement as h,Fragment,useContext,useEffect,useRef} from 'react';
import {NavLink,Outlet,useLocation} from 'react-router-dom';
import {ThemeContext} from '../contexts/ThemeContext';
import Button from './Button';
import Contact from './Contact';
export default function Layout() {
  const {theme,toggleTheme} = useContext(ThemeContext);
  const {pathname,hash} = useLocation();
  const previous = useRef(pathname);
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
    h('header',null,h(NavLink,{to:'/',className:'monogram','aria-label':'Neto Santos, início'},'NS',h('span',{'aria-hidden':true},'.')),
      h('nav',{'aria-label':'Principal'},
        h(NavLink,{to:'/',end:true},'Projetos'),h(NavLink,{to:'/sobre'},'Sobre mim'),
        h(NavLink,{to:'/github'},'GitHub'),h('a',{href:'#contato'},'Contato')),
      h(Button,{onClick:toggleTheme},
        h('svg',{width:19,height:19,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round','aria-hidden':true},
          h('path',{d:theme==='claro'?'M21 13A9 9 0 0 1 11 3A9 9 0 1 0 21 13Z':'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4'})),
        theme==='claro' ? 'Tema escuro' : 'Tema claro')),
    h('div',{id:'principal',tabIndex:-1,className:'page-content',key:pathname,'data-page':pathname},h(Outlet)),
    h(Contact));
}
