// frontend/src/pages/Student.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { BsCalendarEventFill } from "react-icons/bs";
import { GrDatabase } from "react-icons/gr";
import Logout from "./Logout";
import '../css/student.css'

export default function Student() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {/* Page Title */}
      <div className="title">
      <h1 >Student Dashboard</h1>
      
     </div>
     <div className="Log">
              <Logout/>
     </div>
 
      {/* Cards Container */}
      <div className="cards-container">
        
        {/* View All Events Card */}
        <div
          onClick={() => navigate("/events")}
          className="card"
        >
          <h1 className="icon"><BsCalendarEventFill/></h1>
          <h2 className="heading">View All Events</h2>
          <p className="description">See all upcoming events and register.</p>
        </div>

        {/* My Registered Events Card */}
        <div
          onClick={() => navigate("/myevents")}
          className="card"
        >
          <h1 className="icon"><GrDatabase/></h1>
          <h2 className="heading">My Registered Events</h2>
          <p className="description">Check the events you have registered for.</p>
        </div>
         
         <div>
        
         </div>
      </div>
     
    </div>
  );
}
