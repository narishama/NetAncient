
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Confirmar from "./pages/Confirmar.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { useAuthStore } from "./store/authStore.js";

export default function App() {
    const token = useAuthStore((s) => s.token);

    return (
        <BrowserRouter>
            <header>
                <Link className="brand" to="/">
                    NET<span>ANCIENT</span>
                </Link>
                <nav>
                    <Link to="/">Inicio</Link>
                    {token ? (
                        <Link to="/dashboard">Panel</Link>
                    ) : (
                        <>
                            <Link to="/login">Iniciar sesión</Link>
                            <Link to="/register">Registro</Link>
                        </>
                    )}
                </nav>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/confirmar/:token" element={<Confirmar />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Home />} />
                </Routes>
            </main>

            <footer>
                NetAncient · EPN
            </footer>
        </BrowserRouter>
    );
}
