import React from 'react'
import './AboutMe.css'

function AboutMe() {
  return (
    <section id='AboutMe' className='AboutMe'>
      <h5>About Me</h5>
      <p>I'm a third-year Software and Data Engineering student at ENSA Khouribga with a strong foundation in data processing, database management, and web development. Passionate about leveraging data for informed decision-making and operational efficiency, I continuously enhance my skills in software and data engineering. My goal is to develop innovative, data-driven solutions that create meaningful impact.</p>
      <div className='path'>
        <div className='path-step'>
          <h6>Baccalaureate</h6>
          <p>Graduated from Al Wahda High School - Tiznit in June 2022.</p>
        </div>
        <div className='arrow-left'>➡</div>
        <div className='arrow-bottom'>⬇</div>
        <div className='path-step'>
          <h6>Two Preparatory Years at ENSA Khouribga</h6>
          <p>Joined ENSA Khouribga in September 2022 and completed two integrated preparatory years.</p>
        </div>
        <div className='arrow-left'>➡</div>
        <div className='arrow-bottom'>⬇</div>
        <div className='path-step'>
          <h6>Software and Data Engineering Major</h6>
          <p>Selected for the IID (Software and Data Engineering) major at ENSA Khouribga in September 2024.</p>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
