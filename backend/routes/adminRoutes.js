import { dash, students,addStudent,updateStudent, deleteStudent, addResult, updateResult, fees, manageFeedback, feesData } from "../controller/adminController.js";
import express from "express";
import upload from "../middleware/multer1.js";
const router=express.Router();

router.get("/dash",dash);
router.get("/students",students);
router.post("/add-student",upload.single("file"),addStudent);
router.post("/update-student",updateStudent);
router.post("/delete-student",deleteStudent);
router.post("/add-result",addResult);
router.post("/update-result",updateResult);
router.post("/fees",fees);
router.get("/manage-feedback",manageFeedback);
router.get("/all-fees-data",feesData);
export default router