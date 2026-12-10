import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
    registrarUsuario,
    iniciarSesion,
    obtenerPerfil,
    confirmarCorreo,
} from "../controllers/authController.js";
import proteger from "../middlewares/authMiddleware.js";


const router = Router();

const limite = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    message: {
        mensaje: "Demasiados intentos. Intenta mas tarde.",
    },
});

router.post("/register", limite, registrarUsuario);
router.post("/login", limite, iniciarSesion);
router.post("/confirmar/:token", limite, confirmarCorreo);
router.get("/perfil", proteger, obtenerPerfil);

export default router;
