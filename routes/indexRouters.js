const express=require('express');
const isLoggedIn = require('../middlewares/isLoggedIn');
const productModel = require('../models/product-model');
const usermodel = require('../models/users-model');
const router=express.Router();

router.get('/', (req,res)=>{

    res.render("index", { error: req.flash('error') , loggedin: false});
});

router.get('/shop', isLoggedIn, async (req, res)=>{
    try {
        let products = await productModel.find();

        res.render('shop', { products ,success: req.flash('success')});
    } catch (err) {
        console.log(err.message);
        req.flash('error', 'Error loading shop');
        res.redirect('/');
    }
});
router.get('/addtocart/:id', isLoggedIn, async (req, res)=>{
    try {
       let user = await usermodel.findOne({ email: req.user.email });
       let product = await productModel.findOne({ _id: req.params.id });
       user.cart.push(product._id);
       await user.save();
         req.flash('success', 'Product added to cart successfully');
       res.redirect('/shop');

    } catch (err) {
        res.send({ error: err.message });
    }
});
router.get('/cart', isLoggedIn, async (req, res) => {
    try {
        let user = await usermodel.findOne({ email: req.user.email }).populate('cart');
        const Totalamt = (Number(user.cart[0].price)+ 20 + Number(user.cart[0].discount));
        res.render("cart", { user, Totalamt });
    } catch (err) {
        console.log(err.message);
        req.flash('error', 'Error loading cart');
        res.redirect('/shop');
    }
});

module.exports=router;