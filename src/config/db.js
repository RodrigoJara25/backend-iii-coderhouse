import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Cargar variables de entorno del archivo .env
dotenv.config(); 

const connectMongoDB = async () => {
    try {
        const url = process.env.MONGO_URL; 
        
        await mongoose.connect(url);
        console.log("Conectado a MongoDB");
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
}

export default connectMongoDB;