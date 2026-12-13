import React, {createElement as h} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import {ThemeProvider} from './contexts/ThemeContext';
import Layout from './components/Layout';
import Projects from './pages/Projects';
import About from './pages/About';
import GitHub from './pages/GitHub';
import '@fontsource-variable/space-grotesk';
import './style.css';
import './demos.css';
import './motion.css';
import './sections.css';

createRoot(document.getElementById('root')).render(
  h(React.StrictMode,null,h(ThemeProvider,null,h(BrowserRouter,null,
    h(Routes,null,h(Route,{element:h(Layout)},
      h(Route,{index:true,element:h(Projects)}),
      h(Route,{path:'sobre',element:h(About)}),
      h(Route,{path:'github',element:h(GitHub)}),
      h(Route,{path:'sobre.html',element:h(Navigate,{to:'/sobre',replace:true})}),
      h(Route,{path:'*',element:h(Navigate,{to:'/',replace:true})})))))));
