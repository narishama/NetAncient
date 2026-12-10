import 'dotenv/config';
import app from './src/app.js';
import conectarDB from './src/config/database.js';
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) 
    throw new Error('Configura JWT_SECRET (minimo 32 caracteres)');
await conectarDB();

app.listen(process.env.PORT ||
     3000, '127.0.0.1', () => console.log('NetAncient API iniciada'));
