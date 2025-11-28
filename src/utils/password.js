import crypto from "crypto";

// Generar hash y salt
export const generarPasswordSeguro = async (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return { hash, salt };
};

// Validar contraseña
export const validarPassword = async (password, hash, salt) => {
  const nuevoHash = crypto
    .pbkdf2Sync(password, salt, 10000, 64, "sha512")
    .toString("hex");
  return nuevoHash === hash;
};
