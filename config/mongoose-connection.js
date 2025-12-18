const mongoose = require('mongoose');
const config = require('config');


const dbgr=require('debug')('development:mongoose');

mongoose
.connect(`${config.get('MONGODB_URI')}/treak-bag`)
.then(function(){
    dbgr("Mongoose connected successfully");
})
.catch(function(err){
    dbgr(err);
});

module.exports=mongoose.connection;
