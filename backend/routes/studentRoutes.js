import express from "express";
const router=express.Router();
import { register ,login, portal, feedback} from "../controller/studentController.js";
import upload from "../middleware/multer1.js";
import auth from "../middleware/auth.js"

router.post("/register",upload.single("file"),register);
router.post("/login",login);
router.get("/portal",auth,portal);
router.post("/feedback",feedback)
export default router