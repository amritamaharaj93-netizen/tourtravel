const app = require('./app');
const env = require('./config/env');
const { query, testConnection } = require('./config/db');
const seedDatabase = require('./database/seed');

async function ensureSchemaAndSeed() {
  try {
    const rows = await query(
      `SELECT COUNT(*) AS cnt FROM information_schema.tables
       WHERE table_schema = ? AND table_name = 'tour_packages'`,
      [env.db.database]
    );
    const hasToursTable = Number(rows[0]?.cnt || 0) > 0;

    if (!hasToursTable) {
      console.log(`Tables missing in "${env.db.database}". Initializing schema and seed data...`);
      await seedDatabase();
      return;
    }

    const tourCountRows = await query('SELECT COUNT(*) AS cnt FROM tour_packages');
    if (Number(tourCountRows[0]?.cnt || 0) === 0) {
      console.log(`"${env.db.database}" is empty. Seeding initial travel catalog...`);
      await seedDatabase();
    }
  } catch (err) {
    if (err.code === 'ER_BAD_DB_ERROR') {
      console.log(`Database "${env.db.database}" not found. Creating and seeding...`);
      await seedDatabase();
      return;
    }
    throw err;
  }
}

async function startServer() {
  try {
    await testConnection();
    console.log(`Connected to MySQL database "${env.db.database}" at ${env.db.host}:${env.db.port}`);
    await ensureSchemaAndSeed();
  } catch (err) {
    if (err.code === 'ER_BAD_DB_ERROR') {
      try {
        await seedDatabase();
      } catch (seedErr) {
        console.warn(`[Warning] Auto-seed failed: ${seedErr.message}`);
      }
    } else {
      console.warn(
        `[Warning] Could not connect to MySQL at startup (${err.message}). ` +
          `Ensure MySQL/XAMPP is running and run "npm run db:seed" inside backend/.`
      );
    }
  }

  app.listen(env.port, () => {
    console.log(`Wanderly API server running on http://localhost:${env.port}`);
  });
}

startServer();
