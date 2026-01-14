import { Router } from "express";
import { generateMockUser, generateMockPet } from "../utils/mocks.js";
import userModel from "../models/user.model.js";
import petModel from "../models/pet.model.js";

const router = Router();

// obtener mascotas simuladas
router.get('/mockingpets', (req, res) => {
    const pets = [];
    for (let i = 0; i < 100; i++) {
        pets.push(generateMockPet());
    }
    res.json({ status: "success", payload: pets });
})

// obtener usuarios simulados
router.get('/mockingusers', (req, res) => {
    const users = [];
    for (let i = 0; i < 50; i++) {
        users.push(generateMockUser());
    }
    res.json({ status: "success", payload: users });
});

// generar e insertar datos simulados en la base de datos
router.post('/generateData', async (req, res) => {
    try {
        const { users, pets } = req.body; 

        if (!users || !pets) {
            return res.status(400).send({ status: "error", error: "Faltan parámetros users o pets" });
        }

        // Generar usuarios
        const usersList = Array.from({ length: parseInt(users) }, generateMockUser);
        // Insertar en Mongo
        await userModel.insertMany(usersList);

        // Generar mascotas
        const petsList = Array.from({ length: parseInt(pets) }, generateMockPet);
        // Insertar en Mongo
        await petModel.insertMany(petsList);

        res.send({ status: "success", message: "Datos insertados correctamente" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", error: "Error interno del servidor" });
    }
});

export default router;