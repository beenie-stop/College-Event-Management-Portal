import React from 'react'
import { useNavigate } from "react-router-dom";
import { IoCreate } from "react-icons/io5";
import { GrUpdate } from "react-icons/gr";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { PiStudentFill } from "react-icons/pi";
import Logout from './Logout';
import '../css/admin.css'

export default function Admin() {
 const navigate = useNavigate();

  return (
    <div className="container">
     
       <div className='title'> {/*title*/}
      <p >Admin Dashboard</p>
      </div>
 
   <div className="Log"> {/*logout*/}
               <Logout/>
      </div>
      

      
      <div className="card-container">{/* Cards Container */}
        
       
        <div
          onClick={() => navigate("/createEvents")}
          className="card"
        >
          <h1 className='icon'><IoCreate /></h1>
          <h2 className="heading">Create Events</h2>
             <p className="description">Add new events.</p>
         
        </div>

        {/* My Registered Events Card */}
        <div
          onClick={() => navigate("/updateEvents")}
          className="card"
        >
          <h1 className='icon'><GrUpdate/></h1>
          <h2 className="heading">Update Events</h2>
             <p className="description">Edit existing event details.</p>
        
        </div>

        {/* Profile Card */}
        <div
          onClick={() => navigate("/deleteEvents")}
          className="card"
        >
          <h1 className='icon'><RiDeleteBin6Fill/></h1>
          <h2 className="heading">Delete Events</h2>
          <p className="description">View and update your profile details.</p>
        </div>

          {/* Profile Card */}
        <div
          onClick={() => navigate("/registeredStudents")}
          className="card"
        >
          <h1 className='icon'><PiStudentFill/></h1>
          <h2 className="heading">Registered Students</h2>
             <p className="description">View all enrolled students.</p>
        
        </div>

      </div>
    </div>
  )
}
