import express from 'express';
import cors from 'cors';

// IMPORTAMOS LOS ROUTERS
import mocksRouter from './routes/mocks.router.js';
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import connectMongoDB from './config/db.js'; 

// IMPORTAMOS SWAGGER
import { swaggerOptions } from './docs/swagger.js'; 
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUiExpress from 'swagger-ui-express';

// dotenv
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

const specs = swaggerJSDoc(swaggerOptions);

connectMongoDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/mocks', mocksRouter);
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
// Ruta de documentación
app.use('/api/docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

export default app;