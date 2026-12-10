import jwt from 'jsonwebtoken';
export default function generarToken(usuario) {
    return jwt.sign({ sub: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h', algorithm: 'HS256' });
}
