


const sql = require("mssql/msnodesqlv8");

const config = {
    server: "localhost",
    port: 1433,
    database: "ProductManagementDB",

    driver: "ODBC Driver 18 for SQL Server",

    options: {
        trustedConnection: true,
        trustServerCertificate: true
    }
};

async function connectDB() {
    try {
        const pool = await sql.connect(config);

        console.log("Connected to Microsoft SQL Server");

        return pool;

    } catch (err) {
        console.error("SQL Server connection failed:");
        console.error(err);

        throw err;
    }
}

module.exports = {
    sql,
    connectDB
};