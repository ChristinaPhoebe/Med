const express=require("express");
const router=express.Router();
const bcrypt=require("bcryptjs");
const User=require("../models/User");
require("dotenv").config();

router.post("/register", async (req,res)=>{
    try{
        const{role,name,email,password,phone,specialization}=req.body;
        const existingUser= await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"Email already registered!!"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser= new User({role,name,email,phone,specialization,password:hashedPassword});
        await newUser.save();
        res.status(201).json({message:"User registered successfully"});
    }
    catch(err){
        console.log("server error");
        res.status(500).json({message:"Registration Error"});
    };
})
router.post("/login", async (req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"user not found"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"invalid password"});
        }
const jwt=require("jsonwebtoken")   
const token=jwt.sign({
    id:user._id,
    role:user.role
},
process.env.JWT_SECRET,
{expiresIn:"1h"}
);
res.status(200).json({
    message:"Login successful!",
    token,
    user:{
        _id:user._id,
        name:user.name,
        role:user.role,
        email:user.email,
        phone:user.phone,
        specialization:user.specialization
    }
});
    }catch(err){
        console.log("login error",err);
        res.status(500).json({messsage:"server error"})
    }
});
router.get('/doctors',async(req,res)=>{
    try{
        const doctors=await User.find({role:"Doctor"}).select('_id name specialization');
        res.json(doctors);
    }catch(error){
        res.status(500).json({message:'error fetching doctors',error});
    }
});
module.exports=router;