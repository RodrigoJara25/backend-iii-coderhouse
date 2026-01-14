import { faker } from "@faker-js/faker";
import { createHash } from "./bcrypt.js";

// Configurar idioma
// faker.setLocale("es");

export const generateMockUser = () => {
    // seleccionar rol aleatorio
    const roles = ['user', 'admin'];
    const randomRole = roles[Math.floor(Math.random() * roles.length)];

    return {
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        age: faker.number.int({ min: 18, max: 65 }),
        password: createHash('coder123'),   // Requisito: password "coder123" encriptada
        role: randomRole,   // Requisito: role user o admin
        pets: []    // Requisito: array pets vacío
    }
}

export const generateMockPet = () => {
    return {
        name: faker.animal.type(), // O faker.person.firstName() para nombre propio
        specie: faker.animal.type(),
        birthDate: faker.date.past(),
        adopted: false
    }
}