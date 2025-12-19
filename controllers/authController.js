const usersmodel=require('../models/users-model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const cookieParser=require('cookie-parser');
const { generateToken } = require('../utils/generatetoken');

module.exports.registerUser = async function (req, res) {
    try {
     let { fullname, email, password } = req.body;
        let user = await usersmodel.findOne({ email: email });
        if (user) {
            return res.status(400).send({ error: 'User already exists' });
        }

        if (!req.body) return res.status(400).send({ error: 'Request body is missing' });

       
        if (!fullname || !email || !password)
            return res.status(400).send({ error: 'fullname, email and password are required' });

      bcrypt.genSalt(10, async function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {

        let user = await usersmodel.create({ fullname, email, password: hash });
          let token = generateToken(user);
        res.cookie('token', token);
        res.status(201).send("User Registered Successfully");
        });
      
        });


 
    } catch (err) {
        console.log(err.message);
        res.status(500).send({ error: 'Internal server error' });
    }
};

module.exports.loginUser = async function (req, res) {
    try {
let { email, password } = req.body;
        if (!req.body) return res.status(400).send({ error: 'Request body is missing' });
        if (!email || !password)
            return res.status(400).send({ error: 'email and password are required' });
        let user = await usersmodel.findOne({ email: email });
        if (!user) {
            return res.status(400).send({ error: 'Invalid email or password' });
        }
        bcrypt.compare(password, user.password, function (err, result) {
            if (result === true) {
                let token = generateToken(user);
                res.cookie('token', token);
                res.status(200).send("User Logged In Successfully");
            } else {
                return res.status(400).send({ error: 'Invalid email or password' });
            }
        });
    } catch (err) {
        console.log(err.message);
        res.status(500).send({ error: 'Internal server error' });
    }

}