import mongoose from 'mongoose';
export default async function conectarDB() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado');
}
