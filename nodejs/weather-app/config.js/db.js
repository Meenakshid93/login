const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Users',
    password: 'Meenakshi26',
    port: 5432
});

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   max: 10,                    // Maximum 10 connections
//   idleTimeoutMillis: 30000,   // Close idle connections after 30 sec
//   connectionTimeoutMillis: 2000 // Wait up to 2 sec to connect
// });
// pool.on('error', (err) => {
//   console.error('Unexpected database error:', err);
// });
// pool.query('SELECT NOW()')
//   .then(result => console.log('DB connected:', result.rows[0]))
//   .catch(error => console.error('DB connection failed:', error.message));

module.exports = pool;