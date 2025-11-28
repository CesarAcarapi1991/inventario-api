import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ error: "Token requerido" });
        }

        const user = jwt.verify(token, process.env.JWT_SECRET);
        req.user = user;

        next();
    } catch (error) {
        return res.status(403).json({ error: "Token inválido" });
    }
};
