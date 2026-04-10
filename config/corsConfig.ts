// corsConfig.ts
import { CorsOptions } from "cors";

export const getCorsOptions = (): CorsOptions => {
    const isDevelopment = process.env.NODE_ENV === "development";

    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [];

    if (isDevelopment) {
        return {
            origin: true,
            credentials: true,
            methods: ["GET", "POST", "PUT", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization"],
        };
    }

    return {
        origin: (origin, callback) => {
            // Allow requests with no origin (Postman, mobile apps)
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    };
};