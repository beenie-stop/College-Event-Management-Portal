import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import './App.css'
import Signin from './components/Signin'
import Register from './components/Register'
import Howtoregister from './components/Howtoregister'
import Aboutus from './components/Aboutus'
import Contactus from './components/Contactus'
import Student from './components/Student'
import Admin from './components/Admin'
import CreateEvent from './components/CreateEvents'
import UpdateEvent from './components/UpdateEvents'
import MyEvents from './components/MyEvents'
import RegisteredStudents from './components/RegisteredStudents'
import Events from './components/Events'
import DeleteEvent from './components/DeleteEvents'


function App() {
return(
  <>
 
   {/* <Home/>  */}
    <Routes >
          <Route path='/' element={<Home/>}/>
        <Route path='/Howtoregister' element={<Howtoregister />} />
        <Route path='/Contactus' element={<Contactus />} />
        <Route path='/Signin' element={<Signin />} />
        <Route path='/Register' element={<Register />}/>
        <Route path="/AboutUs" element={<Aboutus />}/>
         <Route path="/Student" element={<Student />}/>
          <Route path="/Admin" element={<Admin />}/>
           <Route path="/CreateEvents" element={<CreateEvent />}/>
            <Route path="/UpdateEvents" element={<UpdateEvent />}/>
            <Route path="/RegisteredStudents" element={<RegisteredStudents />}/>
            <Route path="/MyEvents" element={<MyEvents />}/>
            <Route path="/Events" element={<Events />}/>
             <Route path="/DeleteEvents" element={<DeleteEvent />}/>
  
  


      </Routes>
    
      {/* <Student/>
      <Admin/> */}
  
  </>

)
}

export default App
