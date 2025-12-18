const mongoose=require('mongoose');

const ownerSchema=mongoose.Schema({
fullname:{
    type:String,
    minLength:3,
    maxLength:30,
    trim: true
},
email:String,
password:String,
cart:{
type:Array,
default:[]
},
orders:{
type:Array,
default:[]
},
isadmin:{
type:Boolean,
},
contact: Number ,
picture:    String,

});

module.exports = mongoose.model('owner', ownerSchema);