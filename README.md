# NetAncient v0.1.0
Proyecto académico de monitoreo de infraestructura multisucursal. Esta versión incluye inicio, registro, login JWT y panel privado. Sin monitoreo real, correo de confirmación, roles ni machine learning. Registro abierto solo para demostración local; no desplegar así en producción. El token se mantiene en memoria y se pierde al recargar.

## Instalación (CMD de Windows)
Instalar Node.js LTS y MongoDB Community Server, iniciar el servicio MongoDB.

```cmd
cd backend
npm install
copy .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copiar el resultado en JWT_SECRET dentro de backend/.env. Ejecutar `npm run dev`.
En otra terminal, desde la raíz:
```cmd
cd frontend
npm install
npm run dev
```
Abrir http://localhost:5173. Registrar una cuenta, iniciar sesión, verificar panel, cerrar sesión. Probar contraseña incorrecta y correo duplicado. El backend escucha solo en localhost.

## Git
Desde la raíz: `git init`, `git add .`, `git commit -m "feat: version inicial de NetAncient"`. Crear repositorio vacío en GitHub y configurar origin. No subir .env ni node_modules. No usar datos reales de empresas en el repositorio.

## Arquitectura futura
Agentes C++ autorizados, API HTTPS, redes multisucursal, métricas e incidentes. Python y ML quedan fuera de esta versión.
