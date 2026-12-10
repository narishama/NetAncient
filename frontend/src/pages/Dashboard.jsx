import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore.js";
import { obtenerPerfil } from "../services/authService.js";
export default function Dashboard() {
    const { token, usuario, salir } = useAuthStore();
    const [estado, setEstado] = useState("Verificando sesión...");
    useEffect(() => {
        let activo = true;
        obtenerPerfil(token)
            .then(() => {
                if (activo) setEstado("Sesión verificada por el servidor");
            })
            .catch((e) => {
                if (activo) {
                    if (e.response?.status === 401) salir();
                    else setEstado("No se pudo verificar la sesión");
                }
            });
        return () => {
            activo = false;
        };
    }, [token, salir]);
    return (
        <section className="formcard">
            <small>ACCESO PRIVADO</small>
            <h1>Bienvenido, {usuario?.nombre}</h1>
            <p>{estado}</p>
            <p>
                pantalla de monitoreo de dispositivos
            </p>
            <button onClick={salir}>Cerrar sesión</button>
        </section>
    );
}
