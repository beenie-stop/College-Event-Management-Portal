import User from "../models/userschema.js"
import bcrypt from 'bcrypt'
import  jwt from "jsonwebtoken"

export const register=async(req, res)=>{
    try{
        const{name,email,password, dob,gender,role}=req.body

        if(!name)return res.status(400).send({message:"Please Provide Name"});
        if(!email)return res.status(400).send({message:"Please Provide Email"});
        if(!password)return res.status(400).send({message:"Please Provide Password"});
          if(!dob)return res.status(400).send({message:"Please Provide Date Of Birth"});
            if(!gender)return res.status(400).send({message:"Please Provide Gender"});
              if(!role)return res.status(400).send({message:"Please Provide Role"});

        let existUser=await User.findOne({email})
        if(existUser)return res.status(400).send({message:"User Already Registered"});

        let hashedPassword= await bcrypt.hash(password,10);
        let newUser=await User.create({name,email,password:hashedPassword,dob,gender,role});
        res.status(201).send({message:"User Registered Succesfully",newUser:newUser});

    }catch(err){
        console.log(err)
    }
}

export const signIn = async (req, res)=>{
    const{email,password}=req.body;

    if(!email)return res.status(400).send({message:"Please Provide Email"});
    if(!password)return res.status(400).send({message:"Please Provide Password"});

    let existUser=await User.findOne({email});
    if(!existUser)return res.status(400).send({message:"Please Register First"});

    const compare= await bcrypt.compare(password, existUser.password);
    if(!compare)return res.status(400).send({message:"Invalid Password"});

    let payload={
      userId:existUser._id,
      role: existUser.role,
        email: existUser.email
    };

    let token = await jwt.sign(payload, process.env.JWT_SECRET);// to generate token

  
  res.status(200).send({
    message: "login successful and token generated",
    token: token,
     role: existUser.role, 
  name: existUser.name,
    user: existUser
  });
};

