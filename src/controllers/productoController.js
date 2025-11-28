import { pool } from "../config/db.js";

// -------------------------
// Listar todos los productos
// -------------------------
export const listarProductos = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM productos ORDER BY id`);
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------------
// Obtener un producto por ID
// -------------------------
export const obtenerProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM productos WHERE id = $1`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------------
// Crear un nuevo producto
// -------------------------
export const crearProducto = async (req, res) => {
    try {
        const { codigo, nombre, descripcion, stock, precio } = req.body;

        await pool.query(
            `INSERT INTO productos (codigo, nombre, descripcion, stock, precio)
             VALUES ($1,$2,$3,$4,$5)`,
            [codigo, nombre, descripcion, stock, precio]
        );

        res.json({ mensaje: "Producto creado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------------
// Actualizar un producto
// -------------------------
export const actualizarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { codigo, nombre, descripcion, stock, precio } = req.body;

        const result = await pool.query(
            `UPDATE productos
             SET codigo=$1, nombre=$2, descripcion=$3, stock=$4, precio=$5
             WHERE id=$6`,
            [codigo, nombre, descripcion, stock, precio, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json({ mensaje: "Producto actualizado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------------
// Eliminar un producto
// -------------------------
export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`DELETE FROM productos WHERE id=$1`, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json({ mensaje: "Producto eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
