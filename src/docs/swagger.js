import dotenv from 'dotenv';

dotenv.config();

// Obtenemos el puerto del .env, o usamos 8080 por defecto
const PORT = process.env.PORT || 8080;

export const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: "Documentación del poder y del saber",
            description: "API pensada para clase de Swagger - Proyecto Final",
            version: "1.0.0"
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: "Servidor local"
            }
        ]
    },
    // La ruta debe apuntar a donde guardaste el YAML de Mocks que hicimos
    apis: [`./src/docs/*.yml`] 
};