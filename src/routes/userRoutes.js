import express from "express";
import { 
  crearUsuario, 
  listarUsuarios,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerPermisosUsuario,
  actualizarPermisosUsuario,
  listarUsuariosRoles
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js";  // JWT
import { permisoMiddleware } from "../middleware/permisos.js"; // RBAC

const router = express.Router();

router.get("/lista_usuarios/", authMiddleware, permisoMiddleware("usuarios:list-permiso"), listarUsuariosRoles);

router.post( "/", authMiddleware, permisoMiddleware("usuarios:create"), crearUsuario);
router.get("/", authMiddleware, permisoMiddleware("usuarios:list"), listarUsuarios);
router.get("/:id", authMiddleware, permisoMiddleware("usuarios:read"), obtenerUsuario);
router.put("/:id", authMiddleware, permisoMiddleware("usuarios:update"), actualizarUsuario);
router.delete("/:id", authMiddleware, permisoMiddleware("usuarios:delete"), eliminarUsuario);


router.get("/:id/permisos", authMiddleware, permisoMiddleware("usuarios:read-permiso"), obtenerPermisosUsuario);
router.post("/:id/permisos", authMiddleware, permisoMiddleware("usuarios:update-permiso"), actualizarPermisosUsuario);

export default router;
