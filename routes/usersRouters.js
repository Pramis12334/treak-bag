const express=require('express');
const router=express.Router();

const usersmodel=require('../models/users-model');

router.get('/',function(req,res){
    res.send("users Router Working");
});

router.post("/register",async function(req,res){
    try{
 let{fullname, email, password}=req.body;
    const user = await usersmodel.create({
        fullname,
        email,
        password
    });

    res.send(user);
    } catch(err){
        console.log(err.message);
    }
   
});
module.exports= router;