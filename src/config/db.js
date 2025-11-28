import dotenv from "dotenv";
dotenv.config(); // cargar variables antes de usar Pool

import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: process.env.DB_USER,           // postgres
  host: process.env.DB_HOST,           // localhost
  database: process.env.DB_NAME,       // inventario
  password: process.env.DB_PASS,       // contraseña SCRAM
  port: Number(process.env.DB_PORT),   // puerto
});
