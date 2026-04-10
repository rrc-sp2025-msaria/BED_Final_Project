import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";

import eventRoutes from "./api/v1/routes/eventRoutes";
import memberRoutes from "./api/v1/routes/memberRoutes";
import registrationRoutes from "./api/v1/routes/registrationRoutes";

dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan("combined"));
app.use(helmet());
app.use(cors());

app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/members", memberRoutes);
app.use("/api/v1/registrations", registrationRoutes);

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
});

export default app;