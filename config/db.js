require('dotenv').config();
const mysql = require('mysql2/promise');

// Task 1: connects to whichever local database service the developer has
// running (MySQL by default here — swap the driver for pg/sqlite3 if you'd
// rather use PostgreSQL or SQLite for this project).
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'obituary_platform',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true
});

module.exports = pool;
