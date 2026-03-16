import mongoose from "mongoose";

const dbconnection = async ()=>{
 try {
       await mongoose.connect(process.env.MONGO_URI)
    console.log("db connected successfully")
 } catch (err) {
    console.log("error in connecting db " , err)
 }
}

export default dbconnection
