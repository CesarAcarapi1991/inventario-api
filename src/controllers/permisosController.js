import { pool } from "../config/db.js";

export const obtenerRoles = async (req, res) => {
    const roles = await pool.query("SELECT * FROM roles ORDER BY id");
    res.json({ ok: true, roles: roles.rows });
};

export const obtenerPermisos = async (req, res) => {
    const permisos = await pool.query("SELECT * FROM permisos ORDER BY id");
    res.json({ ok: true, permisos: permisos.rows });
};

export const obtenerPermisosDelRol = async (req, res) => {
    const { id } = req.params;

    const permisos = await pool.query(`
        SELECT p.*
        FROM permisos p
        JOIN rol_permisos rp ON p.id = rp.permiso_id
        WHERE rp.rol_id = $1
    `, [id]);

    res.json({ ok: true, permisos: permisos.rows });
};

export const asignarPermisosRol = async (req, res) => {
    const { id } = req.params;
    const { permisos } = req.body; // array de ID permisos

    try {
        await pool.query("BEGIN");

        await pool.query("DELETE FROM rol_permisos WHERE rol_id = $1", [id]);

        for (const permisoId of permisos) {
            await pool.query(
                "INSERT INTO rol_permisos (rol_id, permiso_id) VALUES ($1, $2)",
                [id, permisoId]
            );
        }

        await pool.query("COMMIT");

        res.json({ ok: true, message: "Permisos actualizados" });

    } catch (error) {
        await pool.query("ROLLBACK");
        res.status(500).json({ ok: false, message: error.message });
    }
};
