const express=require('express');
const productmodel=require('../models/product-model');
const upload = require('../config/multer-config');

const router=express.Router();

router.post('/create',upload.single('image'),async function(req,res){
    try {
let{image, name, price, discount, bgcolor, panelcolor, textcolor}=req.body;
let product = await productmodel.create({
    image: req.file.buffer,
    name,
    price,
    discount,
    bgcolor,
    panelcolor,
    textcolor
});
req.flash('success', 'Product Created Successfully');
res.redirect("/owners/admin");
    } catch (err) {
        res.send({error: err.message});
    }
});
module.exports=router;