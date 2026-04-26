import React from 'react'
import './HeroSection.css'
import profile from '../../assets/images/profile.png'
import logo from '../../assets/images/logo_portfolio.png'

const HeroSection = () => {
  return (
    <section id='Home' className='HeroSection'>
      <img src={logo} className='logo'></img>
      <img src={profile} className='me'/>
      <div className='right_hero'>
        <h1>I am Aimad ASSAMI</h1>
        <p className='description-hero1'>A Software and Data Engineering Student at ENSA Khouribga.</p>
        <p className='description-hero2'>I turn data into insights and ideas into clean, responsive web experiences.<br />
            Passionate about solving real-world problems with code and creativity.</p>
        <div className="resume">
            <a href="../../../public/ASSAMI_Aimad_CV.pdf" download><button className="download-resume">Download my CV</button></a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
