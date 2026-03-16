import express from "express";
import cookieParser from "cookie-parser";
import "dotenv/config";
import dbconnection from "./config/database.js";
import authRouter from "./routes/auth.routes.js";
import taskRouter from "./routes/task.route.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
dbconnection();

app.use("/auth" ,authRouter)
app.use("/tasks",taskRouter)
export default app