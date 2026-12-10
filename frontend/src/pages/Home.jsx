import { Link } from "react-router-dom";
import images from "../assets/prometheus.jpg";
export default function Home() {
    return (
        <>
            <section className="hero">
                <div>
                    <small>INFRAESTRUCTURA MULTISUCURSAL</small>
                    <h1>
                        Controla tu red.
                        <br />
                        <span>Protege tu infraestructura.</span>
                    </h1>
                    <p>
                        Una plataforma para centralizar la gestión de equipos, servidores y
                        redes empresariales.
                    </p>
                    <Link className="btn" to="/login">
                        Acceder a NetAncient
                    </Link>
                </div>
                <img
    src={images}
    alt="Monitoreo de redes"
    className="images"
/>

            </section>
            <section className="modules">
                <article>
                    <small>MÓDULO 01</small>
                    <h3>Redes y conectividad</h3>
                    <p>Monitoreo de redes, latencia y pérdida de paquetes.</p>
                </article>

                <article>
                    <small>MÓDULO 02</small>
                    <h3>Equipos y servidores</h3>
                    <p>Supervisión de CPU, memoria RAM y almacenamiento.</p>
                </article>

                <article>
                    <small>MÓDULO 03</small>
                    <h3>Gestión multisucursal</h3>
                    <p>Administración centralizada de sucursales empresariales.</p>
                </article>
            </section>
        </>
    );
}
