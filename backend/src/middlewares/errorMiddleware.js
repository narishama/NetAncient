export default function manejarError(error, req, res, next) {
    if (error.code === 11000) return res.status(409).json({ mensaje: 'Correo ya registrado' });
    if (error.name === 'ValidationError' || error.status === 400) return res.status(400).json({ mensaje: 'Datos invalidos' });
    console.error(error.message);
    res.status(500).json({ mensaje: 'Error del servidor' });
}
