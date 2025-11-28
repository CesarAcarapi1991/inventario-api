import { pool } from "../config/db.js";
import { generarPasswordSeguro } from "../utils/password.js";

export const crearUsuario = async (req, res) => {
  try {
    const { identificacion, nombre_completo, email, password, rol_id } = req.body;

    if (!identificacion || !email || !password || !rol_id) {
      return res.status(400).json({ message: "Identificación, email, password y rol_id son obligatorios" });
    }

    // Generar hash y salt
    const { hash, salt } = await generarPasswordSeguro(password);

    // Insertar en DB
    const result = await pool.query(
      `INSERT INTO usuarios (identificacion, nombre_completo, email, password_hash, password_salt, rol_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, identificacion, email, rol_id`,
      [identificacion, nombre_completo || "", email, hash, salt, rol_id]
    );

    res.status(201).json({
      message: "Usuario creado correctamente",
      usuario: result.rows[0],
    });

  } catch (error) {
    console.error(error);
    if (error.code === "23505") { // Violación de unique
      res.status(400).json({ message: "El email o identificacion ya existe" });
    } else {
      res.status(500).json({ message: "Error al crear usuario" });
    }
  }
};

export const listarUsuarios = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, identificacion, email, rol_id, estado, created_at FROM usuarios`
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT id, identificacion, email, rol_id, estado FROM usuarios WHERE id = $1`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ error: "Usuario no encontrado" });

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { identificacion, email, rol_id, estado } = req.body;

    await pool.query(
      `UPDATE usuarios SET identificacion=$1, email=$2, rol_id=$3, estado=$4 WHERE id=$5`,
      [identificacion, email, rol_id, estado, id]
    );

    res.json({ message: "Usuario actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(`DELETE FROM usuarios WHERE id = $1`, [id]);

    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Listar todos los usuarios con su rol
export const listarUsuariosRoles = async (req, res) => {
    const result = await pool.query(`
        SELECT u.id, u.identificacion, u.nombre_completo, u.email,
               r.nombre AS rol
        FROM usuarios u
        LEFT JOIN roles r ON r.id = u.rol_id
        ORDER BY u.id;
    `);

    res.json({ ok: true, usuarios: result.rows });
};

// Obtener todos los permisos (rol + extras)
export const obtenerPermisosUsuario = async (req, res) => {
    const { id } = req.params;

    // Permisos heredados del rol
    const rolPermisos = await pool.query(`
        SELECT p.id, p.nombre 
        FROM permisos p
        JOIN rol_permisos rp ON rp.permiso_id = p.id
        JOIN usuarios u ON u.rol_id = rp.rol_id
        WHERE u.id = $1
    `, [id]);

    // Permisos individuales
    const userPermisos = await pool.query(`
        SELECT p.id, p.nombre
        FROM permisos p
        JOIN permisos_usuario pu ON pu.permiso_id = p.id
        WHERE pu.usuario_id = $1
    `, [id]);

    res.json({
        ok: true,
        rolPermisos: rolPermisos.rows,
        extraPermisos: userPermisos.rows
    });
};

// Actualizar permisos específicos de usuario
export const actualizarPermisosUsuario = async (req, res) => {
    const { id } = req.params;
    const { permisos } = req.body; // array de IDs

    try {
        await pool.query("BEGIN");

        await pool.query(
            "DELETE FROM permisos_usuario WHERE usuario_id = $1",
            [id]
        );

        for (const permiso of permisos) {
            await pool.query(
                "INSERT INTO permisos_usuario (usuario_id, permiso_id) VALUES ($1, $2)",
                [id, permiso]
            );
        }

        await pool.query("COMMIT");

        res.json({ ok: true, message: "Permisos actualizados" });
    } catch (e) {
        await pool.query("ROLLBACK");
        res.status(500).json({ ok: false, message: e.message });
    }
};
