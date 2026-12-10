
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { confirmarCorreo } from "../services/authService.js";

export default function Confirmar() {
    const { token } = useParams();
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function confirmar() {
        setError("");
        setCargando(true);

        try {
            const { data } = await confirmarCorreo(token);

            navigate("/login", {
                replace: true,
                state: {
                    mensaje: data.mensaje + ". Ya puedes iniciar sesión.",
                },
            });
        } catch (e) {
            setError(
                e.response?.data?.mensaje ||
                "No se pudo confirmar la cuenta"
            );
        } finally {
            setCargando(false);
        }
    }

    return (
        <section className="formcard">
            <small>NETANCIENT / SEGURIDAD</small>

            <h1>Confirmar cuenta</h1>

            <p>
                Confirma tu correo electrónico para activar
                tu cuenta de NetAncient.
            </p>

            {error && (
                <p role="alert" className="error">
                    {error}
                </p>
            )}

            <button onClick={confirmar} disabled={cargando}>
                {cargando ? "Confirmando..." : "Confirmar cuenta"}
            </button>

            <Link to="/login">Volver al inicio de sesión</Link>
        </section>
    );
}
