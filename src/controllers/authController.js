import { pool } from "../config/db.js";
import { validarPassword } from "../utils/password.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email y contraseña son obligatorios" });

    const result = await pool.query("SELECT * FROM usuarios WHERE email=$1 AND estado=true", [email]);
    if (result.rows.length === 0)
      return res.status(401).json({ message: "Usuario no encontrado o inactivo" });

    const usuario = result.rows[0];
    const valido = await validarPassword(password, usuario.password_hash, usuario.password_salt);

    if (!valido) return res.status(401).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: usuario.id, rol_id: usuario.rol_id }, process.env.JWT_SECRET, { expiresIn: "2h" });

    res.json({ message: "Login exitoso", token });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};