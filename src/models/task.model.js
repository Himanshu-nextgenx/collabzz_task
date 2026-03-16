import mongoose from "mongoose";

const taskModel = new mongoose.Schema({
  title: {
    type: String,
    requried: [true, "title is requried"],
  },
  description: {
    type: String,
    required: [true, "description is required"],
  },
  status: {
    type: String,
    required: [true, "status is required"],
    enum: ["todo", "in-progress", "done"],
    default: "todo",
  },
  assignedTO: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    
  },
  createdBy:{
     type: mongoose.Schema.Types.ObjectId,
    ref: "User",

  }

},{timestamps:true});

const Task = mongoose.model("Task",taskModel)

export default Task;
