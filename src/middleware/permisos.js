export const permisoMiddleware = (permiso) => {
  return async (req, res, next) => {
    const rol_id = req.user.rol_id; // viene del JWT
    // Consultar en DB si el rol tiene el permiso
    const { pool } = await import("../config/db.js");

    console.log("Verificando permiso:", permiso, "para rol_id:", rol_id);

    const result = await pool.query(
      `SELECT 1 FROM rol_permisos rp
       JOIN permisos p ON p.id = rp.permiso_id
       WHERE rp.rol_id=$1 AND p.nombre=$2`,
      [rol_id, permiso]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({ message: "No tienes permiso para esta acción" });
    }

    next();
  };
};

export const verificarPermiso = (permisoRequerido) => {
    return async (req, res, next) => {
        const usuarioId = req.user.id; 

        const result = await pool.query(`
            SELECT p.nombre 
            FROM permisos p
            JOIN rol_permisos rp ON p.id = rp.permiso_id
            JOIN usuarios u ON u.rol_id = rp.rol_id
            WHERE u.id = $1
        `, [usuarioId]);

        const permisos = result.rows.map(r => r.nombre);

        if (!permisos.includes(permisoRequerido)) {
            return res.status(403).json({
                ok: false,
                message: `No tienes permiso: ${permisoRequerido}`
            });
        }

        next();
    };
};

export const soloAdmin = (req, res, next) => {
    if (req.user.rol !== "admin") {
        return res.status(403).json({
            ok: false,
            message: "Solo el administrador puede acceder a esta función"
        });
    }
    next();
};
