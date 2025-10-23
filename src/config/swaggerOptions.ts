export const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Content Moderation API - v1",
      version: "1.0.0",
      description: "API documentation for the Content Moderation Service",
    },
    servers: [{ url: "http://localhost:3000/api/v1" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/api/v1/routes/*.ts"],
};
