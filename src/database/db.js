require("dotenv").config();
const mysql = require("mysql2/promise");

module.exports = mysql.createConnection({
  host: process.env.MYSQL_HOST,
  port: process.env.MYSQL_POFRT,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DB_NAME,
});
