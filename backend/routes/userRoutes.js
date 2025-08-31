import express from "express"

import { register,signIn} from "../controller/usercontroller.js"
import { authentication, studentOnly, adminOnly } from "../middleware/auth.js";
import { deleteEvent,updateEvent,getEvents, createEvent, registerEvent,getMyEvents, getRegisteredStudents } from "../controller/eventcontroller.js";



const router=express.Router();

router.post('/register',register)
router.post('/signin', signIn)




router.post("/create", authentication, adminOnly, createEvent);
router.get("/allevent", getEvents);
router.post("/studentRegister/:id",authentication,studentOnly, registerEvent);
router.patch("/update/:id", authentication, adminOnly, updateEvent);
router.delete("/delete/:id", authentication, adminOnly, deleteEvent);
router.get("/getMyEvents", authentication, getMyEvents);
router.get("/registeredStudents/:id", authentication, adminOnly, getRegisteredStudents);



export default router;