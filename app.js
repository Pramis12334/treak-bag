const cookieParser = require('cookie-parser');
const express=require('express');
const app=express();
const path=require('path');
const ownersRouter=require('./routes/ownersRouters');
const usersRouter=require('./routes/usersRouters');
const productsRouter=require('./routes/productsRouters');

const db=require('./config/mongoose-connection');

// Middleware to parse JSON bodies
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.use("/owners",ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);

app.listen(3000);