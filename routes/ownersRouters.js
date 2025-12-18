const express=require('express');
const ownermodel=require('../models/owner-model');
const productmodel=require('../models/product-model');
const usermodel=require('../models/user-model');

const router=express.Router();

router.get('/',function(req,res){
    res.send("Owners Router Working");
});
if(process.env.NODE_ENV === "development"){
router.post('/create',async function(req,res){
    let{fullname,email,password}=req.body;
    let owner =await ownermodel.find();
    if(owner.length>0){
        return res
        .status(400)
        .send("Owner Already Exists");
    }
    else{
        let owner =await ownermodel.create({
            fullname,
            email,
            password
        });
        res.status(201).send("Owner Created Successfully");
    }
});
}




module.exports=router;