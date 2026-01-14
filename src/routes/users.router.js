import { Router } from 'express';
import userModel from '../models/user.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const users = await userModel.find();
        // Usamos .json para forzar la cabecera Content-Type: application/json
        res.json({ status: "success", payload: users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", error: "Error interno al obtener usuarios" });
    }
});

export default router;