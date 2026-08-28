

const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Product Management SQL Server API",
            version: "1.0.0",
            description:
                "REST API for managing products stored in Microsoft SQL Server"
        },

        servers: [
            {
                url: "http://localhost:3001",
                description: "SQL Server API - Local Development"
            }
        ]
    },

    // Swagger will scan this file for API documentation
    apis: ["./src/routes/productRoutes_sql.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;