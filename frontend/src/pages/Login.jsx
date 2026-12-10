import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { iniciarSesion } from "../services/authService.js";
import { useAuthStore } from "../store/authStore.js";
export default function Login() {
    const [datos, setDatos] = useState({ correo: "", password: "" });
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const iniciar = useAuthStore((s) => s.iniciar);
    async function enviar(e) {
        e.preventDefault();
        setError("");
        setCargando(true);
        try {
            const { data } = await iniciarSesion(datos);
            iniciar(data.token, data.usuario);
            navigate("/dashboard");
        } catch (e) {
            setError(
                e.response?.data?.mensaje || "No se pudo conectar con el servidor",
            );
        } finally {
            setCargando(false);
        }
    }
    return (
        <section className="formcard">
            <small>NETANCIENT / ACCESO</small>
            <h1>Iniciar sesión</h1>
            {location.state?.mensaje && <p role="status">{location.state.mensaje}</p>}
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
                            value={datos[c]}
                            onChange={(e) => setDatos({ ...datos, [c]: e.target.value })}
                        />
                    </label>
                ))}
                {error && (
                    <p role="alert" className="error">
                        {error}
                    </p>
                )}
                <button disabled={cargando}>
                    {cargando ? "Procesando..." : "Ingresar"}
                </button>
            </form>
            <Link to="/register">Crear una cuenta</Link>
        </section>
    );
}
