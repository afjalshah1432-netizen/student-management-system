import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cnnDb from "./connection/db.js";
import studentRoutes from "./routes/studentRoutes.js"
import cors from "cors";
import helmet from "helmet";
import adminRoutes from "./routes/adminRoutes.js"

const app=express();
app.use(cors());
app.use(helmet({
    crossOriginResourcePolicy: false
}));
app.use(express.json());
app.use("/uploads",express.static("uploads"));

cnnDb();
app.use("/api/student",studentRoutes);
app.use("/api/admin",adminRoutes);

app.listen(process.env.PORT,()=>{
    console.log("server runs at 5000 port");
})
