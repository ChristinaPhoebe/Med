const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    role:{
        type:String,
        enum:["Doctor","Patient"],
        required:true
    },
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    phone:String,
    specialization:String,
},
{timestamps:true});

module.exports = mongoose.model("User", userSchema);