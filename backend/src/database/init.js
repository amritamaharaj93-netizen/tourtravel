const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const env = require('../config/env');

async function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    ...(env.db.ssl ? { ssl: env.db.ssl } : {}),
    multipleStatements: true,
  });

  try {
    await connection.query(schemaSql);
    console.log(`Database "${env.db.database}" and all tables initialized successfully.`);
  } finally {
    await connection.end();
  }
}

if (require.main === module) {
  initDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Database initialization failed:', err.message);
      process.exit(1);
    });
}

module.exports = initDatabase;
