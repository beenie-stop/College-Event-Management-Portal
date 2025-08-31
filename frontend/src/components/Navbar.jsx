import React from 'react'
import {Link} from 'react-router-dom'
import '../css/navbar.css';

export default function Navbar() {
  return (
     <div >
      <nav className='navbar'>
    <div className='left'>
         
           <a href="#hero">Welcome</a>
           <a href="#about">About</a>
    <a href="#why">Why Choose Us</a>
    <a href="#how">How To Register?</a>
      <a href="#contact">Contact Us</a>
        </div>
     <div className='right'>
               <Link to='/Signin'>Sign-In</Link>
          <Link to='/Register'>Register</Link>
     </div>
      </nav>

  
  </div>  
  )
}

