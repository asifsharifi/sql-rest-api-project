


const express = require("express");
const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

// Product API routes
app.use("/api/products", productRoutes);

// Swagger documentation
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Swagger UI at http://localhost:${PORT}/api-docs`);
});