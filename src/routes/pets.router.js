import { Router } from 'express';
import petModel from '../models/pet.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const pets = await petModel.find();
        res.json({ status: "success", payload: pets });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", error: "Error interno al obtener mascotas" });
    }
});

export default router;