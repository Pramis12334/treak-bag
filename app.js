const cookieParser = require('cookie-parser');
const express=require('express');
const app= express();
const path=require('path');
const ownersRouter=require('./routes/ownersRouters');
const usersRouter=require('./routes/usersRouters');
const productsRouter=require('./routes/productsRouters');
const indexRouter=require('./routes/indexRouters');
const expressSession=require('express-session');
const flash=require('connect-flash');

const db=require('./config/mongoose-connection');

// Middleware to parse JSON bodies
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressSession({
    secret: process.env.Express_Session_Secret,
    resave: false,
    saveUninitialized: false
}));
app.use(flash());
app.set('view engine', 'ejs');

require('dotenv').config();

app.use("/owners",ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);
app.use("/index",indexRouter);

app.listen(3000);