// import React from 'react'
import './Navbar.css'
import image from '../../assets/react.svg'
const Navbar = () => {
  return (
    <div className='navbar'>
        <img src={image} alt="" />
     
        <ul className='nav-menu'>
            <li><a href="#"></a>Home</li>
            <li>About</li>
            <li>Project</li>
            <li>Services</li>
            <li>Contact</li>
        </ul>
        <div className="nav-connect">Connect Withh ME</div>
    </div>
  )
}

export default Navbar
