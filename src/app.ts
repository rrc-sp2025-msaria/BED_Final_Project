import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import memberRoutes from "./api/v1/routes/memberRoutes";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api/v1/members", memberRoutes)

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
});

export default app;