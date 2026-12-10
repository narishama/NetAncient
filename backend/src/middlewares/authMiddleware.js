import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";
export default async function proteger(req, res, next) {
    const [tipo, token] = (req.headers.authorization || "").split(" ");
    if (tipo !== "Bearer" || !token)
        return res.status(401).json({ mensaje: "Sesion requerida" });
    let datos;
    try {
        datos = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"],
        });
    } catch {
        return res.status(401).json({ mensaje: "Sesion invalida o expirada" });
    }
    req.usuario = await Usuario.findById(datos.sub);
    if (!req.usuario)
        return res.status(401).json({ mensaje: "Usuario no encontrado" });
    next();
}
