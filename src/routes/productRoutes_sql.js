


const express = require("express");
const router = express.Router();

const { sql, connectDB } = require("../config/db");


/**
 * @swagger
 * tags:
 *   name: SQL Products
 *   description: CRUD operations using Microsoft SQL Server
 */


/**
 * @swagger
 * /api/sql-products:
 *   get:
 *     summary: Get all products
 *     tags: [SQL Products]
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *       500:
 *         description: Database error
 */
router.get("/", async (req, res) => {
    try {
        const pool = await connectDB();

        const result = await pool
            .request()
            .query(`
                SELECT *
                FROM Products
                ORDER BY ProductID
            `);

        res.status(200).json(result.recordset);

    } catch (error) {
        console.error("GET products error:", error);

        res.status(500).json({
            message: "Unable to retrieve products from SQL Server",
            error: error.message
        });
    }
});


/**
 * @swagger
 * /api/sql-products/{id}:
 *   get:
 *     summary: Get one product by ID
 *     tags: [SQL Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product found
 *       404:
 *         description: Product not found
 */
router.get("/:id", async (req, res) => {
    try {
        const pool = await connectDB();

        const result = await pool
            .request()
            .input("ProductID", sql.Int, req.params.id)
            .query(`
                SELECT *
                FROM Products
                WHERE ProductID = @ProductID
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(result.recordset[0]);

    } catch (error) {
        res.status(500).json({
            message: "Database error",
            error: error.message
        });
    }
});


/**
 * @swagger
 * /api/sql-products:
 *   post:
 *     summary: Create a new product
 *     tags: [SQL Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productName
 *               - brand
 *               - price
 *             properties:
 *               productName:
 *                 type: string
 *                 example: ASUS Zenbook 14
 *               brand:
 *                 type: string
 *                 example: ASUS
 *               category:
 *                 type: string
 *                 example: Laptop
 *               price:
 *                 type: number
 *                 example: 1199.99
 *               stock:
 *                 type: integer
 *                 example: 15
 *               color:
 *                 type: string
 *                 example: Blue
 *     responses:
 *       201:
 *         description: Product created successfully
 *       500:
 *         description: Database error
 */
router.post("/", async (req, res) => {
    try {
        const {
            productName,
            brand,
            category,
            price,
            stock,
            color
        } = req.body;

        const pool = await connectDB();

        const result = await pool
            .request()
            .input("ProductName", sql.VarChar(100), productName)
            .input("Brand", sql.VarChar(50), brand)
            .input("Category", sql.VarChar(50), category)
            .input("Price", sql.Decimal(10, 2), price)
            .input("Stock", sql.Int, stock)
            .input("Color", sql.VarChar(30), color)
            .query(`
                INSERT INTO Products
                (
                    ProductName,
                    Brand,
                    Category,
                    Price,
                    Stock,
                    Color
                )

                OUTPUT INSERTED.*

                VALUES
                (
                    @ProductName,
                    @Brand,
                    @Category,
                    @Price,
                    @Stock,
                    @Color
                )
            `);

        res.status(201).json({
            message: "Product created successfully",
            product: result.recordset[0]
        });

    } catch (error) {
        console.error("POST product error:", error);

        res.status(500).json({
            message: "Unable to create product",
            error: error.message
        });
    }
});


/**
 * @swagger
 * /api/sql-products/{id}:
 *   put:
 *     summary: Update an existing product
 *     tags: [SQL Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productName:
 *                 type: string
 *                 example: MacBook Air M3
 *               brand:
 *                 type: string
 *                 example: Apple
 *               category:
 *                 type: string
 *                 example: Laptop
 *               price:
 *                 type: number
 *                 example: 1149.99
 *               stock:
 *                 type: integer
 *                 example: 25
 *               color:
 *                 type: string
 *                 example: Silver
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 */
router.put("/:id", async (req, res) => {
    try {
        const {
            productName,
            brand,
            category,
            price,
            stock,
            color
        } = req.body;

        const pool = await connectDB();

        const result = await pool
            .request()
            .input("ProductID", sql.Int, req.params.id)
            .input("ProductName", sql.VarChar(100), productName)
            .input("Brand", sql.VarChar(50), brand)
            .input("Category", sql.VarChar(50), category)
            .input("Price", sql.Decimal(10, 2), price)
            .input("Stock", sql.Int, stock)
            .input("Color", sql.VarChar(30), color)
            .query(`
                UPDATE Products
                SET
                    ProductName = @ProductName,
                    Brand = @Brand,
                    Category = @Category,
                    Price = @Price,
                    Stock = @Stock,
                    Color = @Color,
                    UpdatedDate = GETDATE()

                OUTPUT INSERTED.*

                WHERE ProductID = @ProductID
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: result.recordset[0]
        });

    } catch (error) {
        console.error("PUT product error:", error);

        res.status(500).json({
            message: "Unable to update product",
            error: error.message
        });
    }
});


/**
 * @swagger
 * /api/sql-products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [SQL Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
router.delete("/:id", async (req, res) => {
    try {
        const pool = await connectDB();

        const result = await pool
            .request()
            .input("ProductID", sql.Int, req.params.id)
            .query(`
                DELETE FROM Products

                OUTPUT DELETED.*

                WHERE ProductID = @ProductID
            `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: result.recordset[0]
        });

    } catch (error) {
        console.error("DELETE product error:", error);

        res.status(500).json({
            message: "Unable to delete product",
            error: error.message
        });
    }
});


module.exports = router;