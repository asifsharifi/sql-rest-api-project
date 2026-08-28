


const express = require("express");
const swaggerUi = require("swagger-ui-express");

const productRoutesSql = require("./routes/productRoutes_sql");
const swaggerSpec = require("./swagger_sql");

const app = express();

app.use(express.json());


// SQL Server routes
app.use("/api/sql-products", productRoutesSql);


// Swagger UI
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);


const PORT = 3001;

app.listen(PORT, () => {

    console.log(
        `SQL API Server running at http://localhost:${PORT}`
    );

    console.log(
        `Swagger UI at http://localhost:${PORT}/api-docs`
    );

});