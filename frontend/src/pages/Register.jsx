
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registrarUsuario } from "../services/authService.js";

export default function Register() {
    const [datos, setDatos] = useState({
        nombre: "",
        apellido: "",
        correo: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    async function enviar(e) {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            await registrarUsuario(datos);

            navigate("/login", {
                state: {
                    mensaje: "Registro correcto. Revisa tu correo para confirmar tu cuenta.",
                },
            });
        } catch (e) {
            setError(
                e.response?.data?.mensaje ||
                "No se pudo conectar con el servidor"
            );
        } finally {
            setCargando(false);
        }
    }

    return (
        <section className="formcard">
            <small>NETANCIENT / ACCESO</small>
            <h1>Crear cuenta</h1>

            <form onSubmit={enviar}>
                {Object.keys(datos).map((c) => (
                    <label key={c}>
                        {c === "password" ? "Contraseña" : c}

                        <input
                            required
                            type={
                                c === "password"
                                    ? "password"
                                    : c === "correo"
                                        ? "email"
                                        : "text"
                            }
                            minLength={c === "password" ? 8 : undefined}
                            value={datos[c]}
                            onChange={(e) =>
                                setDatos({ ...datos, [c]: e.target.value })
                            }
                        />
                    </label>
                ))}

                {error && (
                    <p role="alert" className="error">
                        {error}
                    </p>
                )}

                <button disabled={cargando}>
                    {cargando ? "Procesando..." : "Registrarse"}
                </button>
            </form>

            <Link to="/login">Ya tengo cuenta</Link>
        </section>
    );
}
