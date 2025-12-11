import pkg from "pg";
const { Pool } = pkg;
import dotenv from "dotenv";
dotenv.config();

const pool = new Pool({
  user: process.env.DATABASEUSER as string,
  database: process.env.DATABASENAME as string,
  password: process.env.DATABASEPASSWORD as string,
  port: 5432,
  min:3, //* Minimum number of connections in the pool
  max: 10, //* Maximum number of connections in the pool
  idleTimeoutMillis: 30000, //* How long a connection is allowed to be idle (in milliseconds)
  connectionTimeoutMillis: 2000, //* How long to wait for a connection to become available (in milliseconds)
});

export default pool;
