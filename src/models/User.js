const mongoose = require("mongoose")

// Define the fields stored for every user.
const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        // Keep the password out of normal queries. Login selects it explicitly.
        select:false
    }, 
    role:{
        type:String,
        // These are the only roles accepted by the database.
        enum:["user","admin","moderator"],
        default:"user"
    }

})

// Create the model used to read and write users in MongoDB.
const User = mongoose.model("User",userSchema);
module.exports = User;
