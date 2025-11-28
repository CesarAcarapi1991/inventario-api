import express from "express";
import { listarProductos, crearProducto, obtenerProducto, actualizarProducto, eliminarProducto } from "../controllers/productoController.js";
import { authMiddleware } from "../middleware/auth.js";
import { permisoMiddleware } from "../middleware/permisos.js";

const router = express.Router();

router.post( "/", authMiddleware, permisoMiddleware("productos:create"), crearProducto);
router.get("/", authMiddleware, permisoMiddleware("productos:list"), listarProductos);
router.get("/:id", authMiddleware, permisoMiddleware("productos:read"), obtenerProducto);
router.put("/:id", authMiddleware, permisoMiddleware("productos:update"), actualizarProducto);
router.delete("/:id", authMiddleware, permisoMiddleware("productos:delete"), eliminarProducto);

export default router;