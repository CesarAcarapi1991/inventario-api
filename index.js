import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

import authRoutes from "./src/routes/authRoutes.js";
import productoRoutes from "./src/routes/productoRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import permisosRoutes from "./src/routes/permisosRoutes.js";

const app = express();

// Habilitar CORS
app.use(cors({
    origin: [
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes); 
app.use("/api/usuarios", userRoutes);
app.use("/api/productos", productoRoutes);
app.use("/api/permisos", permisosRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});
