import {createElement as h,Fragment,useContext,useEffect} from 'react';
import {NavLink,Outlet,useLocation} from 'react-router-dom';
import {ThemeContext} from '../contexts/ThemeContext';
import Button from './Button';
import Contact from './Contact';
export default function Layout() {
  const {theme,toggleTheme} = useContext(ThemeContext);
  const {pathname} = useLocation();
  useEffect(() => {
    document.title = ({'/':'Projetos','/sobre':'Sobre mim','/github':'Meu GitHub'}[pathname] || 'Portfólio') + ' | Neto Santos';
    if (!location.hash) window.scrollTo({top:0, behavior:'instant'});
  },[pathname]);
  return h(Fragment,null,
    h('header',null,h(NavLink,{to:'/',className:'monogram','aria-label':'Neto Santos, início'},'NS'),
      h('nav',{'aria-label':'Principal'},
        h(NavLink,{to:'/',end:true},'Projetos'),h(NavLink,{to:'/sobre'},'Sobre mim'),
        h(NavLink,{to:'/github'},'GitHub'),h('a',{href:'#contato'},'Contato')),
      h(Button,{onClick:toggleTheme},theme==='claro' ? 'Tema escuro' : 'Tema claro')),
    h('div',{className:'page-content',key:pathname,'data-page':pathname},h(Outlet)),
    h(Contact));
}
