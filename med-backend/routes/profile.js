const express=require(`express`);
const router=express.Router();
const User=require(`../models/User`);

router.get(`/:id`,async (req,res)=>{
try{
    const user= await User.findById(req.params.id);
    if(!user){
        return res.status(404).json({message:"user not found!"});
    }
    res.json(user);
}catch(err){
    console.log("Error finding profile:",err);
    return res.status(500).json({message:"server error!"});
}
});
router.put(`/:id`, async (req,res)=>{
    try{
        const updatedUser= await User.findByIdAndUpdate(req.params.id, req.body, {new:true});
        res.json(updatedUser);
    }catch(err){
        console.log("error updating the profile!");
        return res.status(500).json({message:err.message});
    }
});
module.exports=router;