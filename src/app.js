import express from 'express';
import mocksRouter from './routes/mocks.router.js';
// 1. IMPORTAMOS LOS NUEVOS ROUTERS
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import connectMongoDB from './config/db.js'; 

const app = express();
const PORT = 8080;

connectMongoDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/mocks', mocksRouter);
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});