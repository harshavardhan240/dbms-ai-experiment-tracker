import mysql  from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Create a pool of reusable connections
const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,  // queue queries if all connections are busy
  connectionLimit:    10,    // max 10 simultaneous connections
  queueLimit:         0      // unlimited queue size
});

// Test the connection immediately when this file is loaded
try {
  const connection = await pool.getConnection();
  console.log('✓ MySQL connected successfully');
  connection.release(); // give the connection back to the pool
} catch (err) {
  console.error('✗ MySQL connection failed:', err.message);
  process.exit(1); // stop the server if DB is unreachable
}

export default pool;