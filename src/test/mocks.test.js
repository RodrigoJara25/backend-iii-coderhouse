import app from "../app.js";
import request from "supertest";
import mongoose from "mongoose";

describe("test api de mocks", () => {
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/backend-iii")
        console.log("Base de datos de prueba conectada");
    });

    afterAll(async () => {
        await mongoose.disconnect();
        console.log("Base de datos de prueba desconectada");
    });

    test("[GET] /api/mocks/mockingpets - debe devolver 100 mascotas", async () => {
        const response = await request(app).get("/api/mocks/mockingpets");

        expect(response.status).toBe(200);
        expect(response.body.payload).toBeInstanceOf(Array);
        expect(response.body.payload).toHaveLength(100);
    });

    test("[GET] /api/mocks/mockingusers - debe devolver 50 usuarios", async () => {
        const response = await request(app).get("/api/mocks/mockingusers");

        expect(response.status).toBe(200);
        expect(response.body.payload).toBeInstanceOf(Array);
        expect(response.body.payload).toHaveLength(50);
    })
    
    test("[POST] /api/mocks/generateData - debe generar e insertar datos simulados", async () => {
        const mockInput = { users: 5, pets: 5 };
        const response = await request(app)
                                    .post("/api/mocks/generateData")
                                    .send(mockInput);
        expect(response.status).toBe(200);
        expect(response.body.status).toBe("success");
        expect(response.body.message).toBe("Datos insertados correctamente");
    });

    test("[POST] /api/mocks/generateData - debe devolver error 400 si faltan datos", async () => {
        const incompleteInput = { users: 5 }; // Falta 'pets'
        const response = await request(app)
                                    .post("/api/mocks/generateData")
                                    .send(incompleteInput);
        expect(response.status).toBe(400);
        expect(response.body.status).toBe("error");
    });

})