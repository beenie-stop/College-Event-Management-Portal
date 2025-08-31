import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer';
import '../css/home.css';

export default function home() {
  return (
    <div className='container'>

      
      <Navbar/>
    

        <div className='hero' id="hero">
            <h1>Discover. Register. Celebrate – College Events Made Simple</h1>
        <p>One platform to explore all campus events, register instantly, and track your participation.</p>
    </div>

     <div className="about-us" id="about">
  <h1>About Us</h1>
  <p>
    The <strong>College Event Management System (CEMS)</strong> is designed to 
    simplify the way students and administrators interact with campus events. 
    Our mission is to bring all cultural, technical, and academic events under 
    one unified platform where students can <em>discover, register, and track </em> 
    their participation with ease.
  </p>
  <p>
    For administrators, CEMS provides powerful tools to <em>create, update, 
    and manage events</em> while keeping track of student registrations. 
    This ensures better communication, organization, and engagement within 
    the campus community.
  </p>
  <p>
    With CEMS, managing events is no longer a manual process – 
    it’s <strong>digital, efficient, and student-friendly</strong>.
  </p>
</div>


    <div className='why-choose-us' id="why">
      <h1>Why Use This Platform</h1>
      <ul>
        <li>✅ Easy Registration – One-click event signup</li>

<li>✅ Track Your Events – View all your registered events in one place</li>

<li>✅ Admin Controls – Create, update, and manage events</li>

<li>✅ Notifications – Never miss an important college event</li>
      </ul>
    </div>

    <div className='how' id="how">
      <h1>How It Works (Step-by-Step)</h1>



<p>Browse Events – Explore all upcoming events on campus.</p>

<p>Register Easily – Sign up with one click.</p>

<p>Participate & Enjoy – Join and track your events.</p>
    </div>

    <div className="contact-us" id="contact">
  <h1>Contact Us</h1>
  <p>
    Have a question, found an issue, or want to share feedback? 
    We’d love to hear from you. Use the details below to reach out, 
    and our team will get back to you shortly.
  </p>

  <div className="contact-details">
    <p><strong>Email:</strong> <a href="mailto:eventsupport@college.com">📩eventsupport@college.com</a></p>
    <p><strong>Phone:</strong> <a href="tel:+911234567890">📞+91 12345 67890</a></p>
  </div>
</div>

<div>
  <Footer/>
</div>

    </div>
  )
}
