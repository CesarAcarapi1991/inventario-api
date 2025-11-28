import express from "express";
import {
    obtenerRoles,
    obtenerPermisos,
    obtenerPermisosDelRol,
    asignarPermisosRol
} from "../controllers/permisosController.js";
import { authMiddleware } from "../middleware/auth.js";  // JWT
import { permisoMiddleware } from "../middleware/permisos.js"; // RBAC

const router = express.Router();

router.get("/roles", authMiddleware, permisoMiddleware("permisos:list-roles"), obtenerRoles);

router.get("/roles/:id/permisos", authMiddleware, permisoMiddleware("permisos:read-roles-permisos"), obtenerPermisosDelRol);
router.post("/roles/:id/permisos", authMiddleware, permisoMiddleware("permisos:write-roles-permisos"), asignarPermisosRol);
router.get("/", authMiddleware, permisoMiddleware("permisos:list-permisos"), obtenerPermisos);
export default router;
