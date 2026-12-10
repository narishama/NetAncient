
import Usuario from "../models/Usuario.js";
import generarToken from "../utils/generarToken.js";
import { enviarCorreoConfirmacion } from "../services/emailService.js";
import crypto from "node:crypto";

const datosUsuario = (u) => ({
    id: u.id,
    nombre: u.nombre,
    apellido: u.apellido,
    correo: u.correo,
    correoConfirmado: u.correoConfirmado,
});

export async function registrarUsuario(req, res, next) {
    try {
        const { nombre, apellido, correo, password } = req.body || {};

        if (
            ![nombre, apellido, correo, password].every(
                (v) => typeof v === "string" && v.trim(),
            )
        )
            return res.status(400).json({
                mensaje: "Completa todos los campos",
            });

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim()) ||
            password.length < 8 ||
            Buffer.byteLength(password) > 72
        )
            return res.status(400).json({
                mensaje: "Correo valido y clave de 8 a 72 bytes requeridos",
            });

        const email = correo.trim().toLowerCase();

        const existe = await Usuario.findOne({ correo: email });

        if (existe)
            return res.status(409).json({
                mensaje: "El correo ya esta registrado",
            });

        // generar token
        const token = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");


        const usuario = await Usuario.create({
            nombre,
            apellido,
            correo: email,
            password,
            correoConfirmado: false,
            tokenConfirmacion: tokenHash,
            tokenConfirmacionExpira: new Date(
                Date.now() + 30 * 60 * 1000
            ),
        });

     
        try {
            await enviarCorreoConfirmacion(email, nombre, token);
        } catch (error) {
            console.error("Error al enviar correo:", error.message);

            return res.status(503).json({
                mensaje: "Cuenta registrada, pero no se pudo enviar el correo de confirmacion",
            });
        }

        res.status(201).json({
            mensaje: "Usuario registrado. Revisa tu correo",
            usuario: datosUsuario(usuario),
        });

    } catch (error) {
        next(error);
    }
}


export async function confirmarCorreo(req, res, next) {
    try {
        const { token } = req.params;

        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const usuario = await Usuario.findOneAndUpdate(
            {
                tokenConfirmacion: tokenHash,
                tokenConfirmacionExpira: { $gt: new Date() },
                correoConfirmado: false,
            },
            {
                $set: { correoConfirmado: true },
                $unset: {
                    tokenConfirmacion: "",
                    tokenConfirmacionExpira: "",
                },
            }
        );

        if (!usuario)
            return res.status(400).json({
                mensaje: "Token invalido o expirado",
            });

        res.json({
            mensaje: "Correo confirmado correctamente",
        });

    } catch (error) {
        next(error);
    }
}


export async function iniciarSesion(req, res, next) {
    try {
        const { correo, password } = req.body || {};

        if (
            typeof correo !== "string" ||
            typeof password !== "string" ||
            Buffer.byteLength(password) > 72
        )
            return res.status(400).json({
                mensaje: "Credenciales invalidas",
            });

        const usuario = await Usuario.findOne({
            correo: correo.trim().toLowerCase(),
        }).select("+password");

        if (!usuario || !(await usuario.compararPassword(password)))
            return res.status(401).json({
                mensaje: "Credenciales incorrectas",
            });

        if (!usuario.correoConfirmado)
            return res.status(403).json({
                mensaje: "Debes confirmar tu correo antes de iniciar sesion",
            });

        res.json({
            token: generarToken(usuario),
            usuario: datosUsuario(usuario),
        });

    } catch (error) {
        next(error);
    }
}

export function obtenerPerfil(req, res) {
    res.json({ usuario: datosUsuario(req.usuario) });
}
