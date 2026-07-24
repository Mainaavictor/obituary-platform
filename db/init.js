// Task 2 helper: creates the obituary_platform database and obituaries
// table by executing db/schema.sql against your local MySQL server.
//
// Usage: npm run init-db

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function initDb() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    console.log('Running schema.sql against local MySQL server...');
    await connection.query(schema);
    console.log('✔ Database "obituary_platform" and table "obituaries" are ready.');
  } catch (err) {
    console.error('✘ Failed to initialize database:', err.message);
    process.exitCode = 1;
  } finally {
    await connection.end();
  }
}

initDb();
