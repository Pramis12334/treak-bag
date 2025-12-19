const express=require('express');
const productmodel=require('../models/product-model');

const router=express.Router();

router.get('/',function(req,res){
    res.send("products Router Working");
});

module.exports=router;