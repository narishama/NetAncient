import api from './api.js';
export const registrarUsuario = datos => api.post('/auth/register', datos);
export const iniciarSesion = datos => api.post('/auth/login', datos);
export const obtenerPerfil = token => api.get('/auth/perfil', { headers: { Authorization: `Bearer ${token}` } });
export const confirmarCorreo = (token) =>
    api.post(`/auth/confirmar/${token}`);