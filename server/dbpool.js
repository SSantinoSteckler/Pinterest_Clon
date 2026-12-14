import 'dotenv/config';
import { DATABASE_URL } from './config.js';
import pg from 'pg';
const { Pool } = pg;

export const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
  connectionTimeoutMillis: 10000,
  allowExitOnIdle: true,
});
