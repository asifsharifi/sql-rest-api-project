

const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Product REST API",
            version: "1.0.0",
            description: "Simple REST API for Swagger testing"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    // Swagger will scan files in the routes folder
    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;