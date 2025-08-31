import mongoose,{mongo} from "mongoose";
const userSchema= new mongoose.Schema({
       name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    dob:{
        type:Date,
        required:true
    },
    gender:{
        type:String,
        enum:["male","female"],
        required:true,
    },
    role:{
        type: String, 
        enum: ["student", "admin"], 
        default: "student",
        required:true
    },
},{timestamps:true})//two feild object and timestamps

const User=mongoose.model('user',userSchema)
export default User;