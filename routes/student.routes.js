import { Router } from "express";
import {registerStudent} from "../controller/student.controller.js"
const studentRouter = Router();
studentRouter.post("/register", registerStudent);

export default studentRouter;
