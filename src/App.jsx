import React from 'react'

import NavBar from './Components/NavBar/NavBar';
import HeroSection from './Components/HeroSection/HeroSection';
import AboutMe from './Components/AboutMe/AboutMe';
import Skills from './Components/skills/Skills';
import Projects from './Components/Projects/Projects';
import Contact from './Components/Contact/Contact';
import Footer from './Components/footer/footer'


export default function App(){

  return(
    <div>
      <NavBar/>
      <HeroSection/>
      <AboutMe/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}