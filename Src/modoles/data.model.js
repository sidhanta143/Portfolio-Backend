
const mongoose=require('mongoose');

const dataschema=new mongoose.Schema({
    name:String,
    email:String,
    message:String,
    Email:String
})

const datamodel=mongoose.model("message",dataschema);


module.exports=datamodel;