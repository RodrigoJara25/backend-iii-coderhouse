# Proyecto Final - Backend III

Este proyecto forma parte de la cursada de **Programación Backend III**, enfocado en la implementación de entornos de prueba, documentación técnica y escalabilidad.

---

## 🛠️ Tecnologías Utilizadas
* **Runtime:** Node.js (ES Modules)
* **Framework:** Express
* **Base de Datos:** MongoDB & Mongoose
* **Documentación:** Swagger (OpenAPI 3.0)
* **Testing:** Jest & Supertest
* **Data Mocking:** FakerJS

---

## 📖 Documentación de la API (Swagger)
La documentación interactiva se encuentra centralizada y permite realizar pruebas de los endpoints directamente desde el navegador.

### **Endpoints Documentados:**
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/api/mocks/mockingpets` | Genera y retorna 100 mascotas simuladas. |
| **GET** | `/api/mocks/mockingusers` | Genera y retorna 50 usuarios simulados con contraseñas encriptadas. |
| **POST** | `/api/mocks/generateData` | Genera e inserta una cantidad dinámica de usuarios y mascotas en la DB. |

### **Cómo visualizarla:**
1. Inicia el servidor:
   ```bash
   npm run dev
   ```
2. Accede a: http://localhost:8080/api/docs


## 🧪 Entorno de Testing
Se han desarrollado tests funcionales de integración para asegurar que la lógica de negocio y la persistencia en base de datos operen correctamente.

### **Pruebas Realizadas:**
* **Validación de Datos:** Verificación de la estructura y cantidad de objetos retornados en los endpoints de tipo `GET`.
* **Persistencia:** Confirmación de que el endpoint `POST /generateData` inserta correctamente los documentos en MongoDB.
* **Manejo de Errores:** Testeo del **Error 400** cuando se omiten parámetros obligatorios (`users` o `pets`) en la generación de datos.

### **Cómo ejecutar los tests:**
Para correr la suite de pruebas con **Jest**, ejecuta el siguiente comando en la terminal:
   ```bash
   npm run test:api
   ```

Nota: El comando incluye --forceExit para garantizar el cierre de procesos asíncronos (servidor y DB) una vez finalizadas las pruebas.

## 🐳 Dockerización

El proyecto ha sido empaquetado utilizando **Docker** para garantizar que el entorno de ejecución sea idéntico en cualquier máquina, evitando problemas de compatibilidad.

### 📦 Imagen Oficial
La imagen se encuentra alojada en **DockerHub**:
👉 [jara2509/proyecto-backend-iii:1.0.0](https://hub.docker.com/r/jara2509/proyecto-backend-iii)

### 🚀 Pasos para ejecutar el contenedor

1. **Descargar la imagen desde DockerHub:**
   ```bash
   docker pull jara2509/proyecto-backend-iii:1.0.0
   ```

2. **Ejecutar el contenedor:** Para que el servidor funcione correctamente, es necesario pasarle la variable de entorno MONGO_URL (preferiblemente de MongoDB Atlas) y mapear el puerto 8080.
   ```bash
   docker run -p 8080:8080 -e MONGO_URL="tu_url_de_mongo_atlas" jara2509/proyecto-backend-iii:1.0.0
   ```

3. **Verificar la ejecución:** Una vez que el contenedor esté corriendo, puedes acceder a la documentación interactiva de la API en: 👉 http://localhost:8080/api/docs