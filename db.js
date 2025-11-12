import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

/*console.log("DEBUG process.env:", process.env.DBUSER, process.env.DBPASSWORD);*/

const pool = new Pool({
  user: process.env.DBUSER,
  host: process.env.DBHOST,
  database: process.env.DBNAME,
  password: process.env.DBPASSWORD,
  port: process.env.DBPORT,
});

export default pool;