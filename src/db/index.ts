const { Pool } = require('pg');
import { config } from '@/config';

// your credentials
export const pool = new Pool({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.name,
});


// const client = await pool.connect();
// try {
//     const result = await client.query('SELECT * FROM products');
//     res.send(result.rows);
// } finally {
//     client.release();
// }