import nodemailer from "nodemailer";

export const enviarCorreoConfirmacion = async (correo, nombre, token) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASSWORD,
        },
    });

    const enlace = `${process.env.FRONTEND_URL}/confirmar/${token}`;

    await transporter.sendMail({
        from: `"NetAncient" <${process.env.EMAIL_USER}>`,
        to: correo,
        subject: "Confirma tu cuenta - NetAncient",
        html: `
            <h1>Bienvenido a NetAncient</h1>
            <p>Hola ${nombre}, gracias por registrarte.</p>
            <p>Confirma tu cuenta mediante el siguiente enlace:</p>
            <a href="${enlace}">Confirmar cuenta</a>
        `,
    });
};
