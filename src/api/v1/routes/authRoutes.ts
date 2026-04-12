import express from "express";
import { signIn } from "../controllers/authController";

const authRoutes = express.Router();

authRoutes.post("/signIn", signIn);

export default authRoutes;