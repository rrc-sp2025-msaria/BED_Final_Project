import express from "express";
import dotenv from "dotenv";
dotenv.config();
import morgan from "morgan";
import cors from "cors";

import { getCorsOptions } from "../config/corsConfig";
import { getHelmetConfig} from "../config/helmetConfig";
import setupSwagger from "../config/swagger";

import eventRoutes from "./api/v1/routes/eventRoutes";
import memberRoutes from "./api/v1/routes/memberRoutes";
import registrationRoutes from "./api/v1/routes/registrationRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import authRoutes from "./api/v1/routes/authRoutes";

const app = express();

app.use(express.json());
app.use(morgan("combined"));
app.use(getHelmetConfig());
app.use(cors(getCorsOptions()));

app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/members", memberRoutes);
app.use("/api/v1/registrations", registrationRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/auth", authRoutes)

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
});

setupSwagger(app);
export default app;