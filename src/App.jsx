import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Outlet } from "react-router-dom";
import Footer from './components/Footer';
import Header from './components/Header';
import ThemeToggler from './components/ThemeToggler';
import VirtualAssistant from './components/VirtualAssistant';


function App() {

  return (
    <HelmetProvider>
    
    <Header />
  <Outlet/>
  {/*<Popup/>/*}
    {/* <CommentSection isLoggedIn={true}/> */}
    {/* <ComingSoon/> */}
    <Footer/>
    <VirtualAssistant/>
    <ThemeToggler/>
    </HelmetProvider>
  )
}

export default App
