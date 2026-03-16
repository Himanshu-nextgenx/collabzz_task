import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import { createTask, deleteTask, getSingleTask, getTasks, updateTaskById } from "../controllers/task.controller.js";
const taskRouter = express.Router();



taskRouter.post("/",authMiddleware,createTask)

taskRouter.get("/",authMiddleware,getTasks)

taskRouter.get("/:id",authMiddleware,getSingleTask)

taskRouter.put("/:id",authMiddleware,updateTaskById)

taskRouter.delete("/:id",authMiddleware,deleteTask)


export default taskRouter