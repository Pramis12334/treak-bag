const express=require('express');
const ownermodel=require('../models/owner-model');

const router=express.Router();

if(process.env.NODE_ENV === "development"){
router.post('/create',async function(req,res){
    if (!req.body) return res.status(400).send({ error: 'Request body is missing' });
    const { fullname, email, password } = req.body;
    if (!fullname || !email || !password)
      return res.status(400).send({ error: 'fullname, email and password are required' });

    let owner = await ownermodel.find();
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

router.get('/admin',function(req, res){
   
    res.render("createproducts", { success: req.flash('success')});
});




module.exports=router;