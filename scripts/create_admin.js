import dotenv from "dotenv";
dotenv.config(); // cargar variables antes de usar Pool

import { pool } from "../src/config/db.js";
import { generarPasswordSeguro } from "../src/utils/password.js";

const crearAdmin = async () => {
  try {
    const identificacion = "vendedor";
    const nombre_completo = "Vendedor 1";
    const email = "vendedor1@carpediem.com";
    const password = "Aqm13Dla02@Qep91"; // contraseña segura
    const rol_id = 2; // administrador (debe existir en tabla roles)

    // Generar hash y salt
    const { hash, salt } = await generarPasswordSeguro(password);

    console.log("Creando usuario ADMIN...");
    console.log(hash);
    console.log(salt);

    // Insertar usuario ADMIN
    const result = await pool.query(
      `INSERT INTO usuarios (identificacion, nombre_completo, email, password_hash, password_salt, rol_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (identificacion) DO NOTHING
       RETURNING id, identificacion, email`,
      [identificacion, nombre_completo, email, hash, salt, rol_id]
    );

    if (result.rows.length > 0) {
      console.log("✔ Usuario ADMIN creado correctamente:", result.rows[0]);
    } else {
      console.log("ℹ️ Usuario ADMIN ya existe, no se creó de nuevo.");
    }

    process.exit(0);

  } catch (error) {
    console.error("❌ Error creando admin:", error.message);
    process.exit(1);
  }
};

// Ejecutar función
crearAdmin();
