
import mongoose from "mongoose";

const userModel = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"userName is required "],
        unique:[true,"username must be unique "]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email must be unique"]
    },
    password:{
        type:String,
        required:[true,"password is required"]
    }
},{timestamps:true})

const User = mongoose.model("User",userModel)

export default User;