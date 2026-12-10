import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
});

try {
    console.log("Iniciando prueba de correo...");
    console.log("Conectando con Gmail...");

    await transporter.verify();

    console.log("Conexion exitosa");
    console.log("Enviando correo...");

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "Prueba NetAncient",
        text: "NetAncient funciona correctamente."
    });

    console.log("Correo enviado correctamente");

} catch (error) {
    console.log("Codigo:", error.code);
    console.log("Error:", error.message);
}