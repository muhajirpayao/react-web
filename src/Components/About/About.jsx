import React from 'react'
import './About.css'
import mypic from '../../assets/pic.jpg'
const About = () => {
  return (
    <div className="About">
        <img src={mypic} alt="" />
        <h1><span>Hi I am Muhajir Payao</span></h1>
        <p>From STI College GLobal City Currenly 4th year college student </p>
        <div className="about-action">
            <div className="Click-action">Click</div>
            <div className="resume-action">See more..</div>
        </div>
    </div>
  )
}

export default About
