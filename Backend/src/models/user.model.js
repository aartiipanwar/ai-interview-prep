const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[ true, "This username is taken"],
        required:true,
    },
    email:{
        type:String,
        unique:[ true, "This email already exists"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
})

const User = mongoose.model("User", userSchema);

module.exports= User;