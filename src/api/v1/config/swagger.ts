import swaggerUi from "swagger-ui-express";

const doc = {
  openapi: "3.0.0",
  info: { title: "Church API", version: "1.0.0" },
  paths: {
    "/api/v1/events": {
      get: { summary: "Get events" },
      post: { summary: "Create event" }
    }
  }
};

export const setupSwagger = (app: any) => {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(doc));
};