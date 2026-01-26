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

## 📂 Estructura del Proyecto

El proyecto está organizado siguiendo una arquitectura modular para facilitar el mantenimiento y la escalabilidad del backend:

```text
PROYECTO-BACKEND-III/
├── src/
│   ├── config/           # Configuración de base de datos y variables de entorno
│   ├── docs/             # Archivos de configuración de Swagger/OpenAPI
│   ├── models/           # Definición de modelos de Mongoose (User, Pet, etc.)
│   ├── routes/           # Manejadores de rutas de Express
│   ├── test/             # Suite de pruebas con Jest y Supertest
│   ├── utils/            # Funciones auxiliares y lógica de Mocking
│   └── app.js            # Punto de entrada y configuración del servidor
├── .dockerignore         # Archivos y carpetas excluidos del build de Docker
├── .env                  # Variables de entorno locales (ignoradas por Git)
├── .env.example          # Plantilla de referencia para variables de entorno
├── .gitignore            # Archivos excluidos del control de versiones
├── docker-compose.yml    # Configuración para orquestación de contenedores
├── Dockerfile            # Instrucciones para la construcción de la imagen Docker
├── package.json          # Gestión de dependencias y scripts del proyecto
└── README.md             # Documentación principal del proyecto
```

## ⚙️ Configuración del Entorno (Local)

Si deseas ejecutar el proyecto de forma local sin utilizar Docker, sigue estos pasos:

### 1. Requisitos Previos
* **Node.js**: Versión 23 recomendada.
* **MongoDB**: Instancia local o clúster en la nube (MongoDB Atlas).

### 2. Instalación de Dependencias
Ejecuta el siguiente comando en la raíz del proyecto para instalar todos los módulos necesarios:
```bash
npm install
```

### 3. Variables de Entorno
El proyecto utiliza variables de entorno para gestionar la conexión a la base de datos de forma segura.

1. Localiza el archivo `.env.example` en la raíz de la carpeta.
2. Crea un nuevo archivo llamado `.env` basándote en dicha plantilla.
3. Completa los valores con tu configuración:

```env
PORT=8080
MONGO_URL="tu_cadena_de_conexion_a_mongodb"
```

**Nota:** Por razones de seguridad, el archivo .env se encuentra incluido en el .gitignore y no debe ser subido al repositorio.

---

## 🛠️ Scripts Disponibles

En el archivo `package.json` se han configurado los siguientes comandos para facilitar el desarrollo y la validación del sistema:

* **`npm start`**: Inicia el servidor en modo producción ejecutando `node src/app.js`.
* **`npm run dev`**: Inicia el servidor en modo desarrollo utilizando la función `--watch` de Node 23 para recargar automáticamente ante cualquier cambio.
* **`npm run test:api`**: Ejecuta la suite completa de pruebas de integración con **Jest** y **Supertest**. Incluye el flag `--forceExit` para garantizar el cierre de conexiones a la base de datos tras finalizar los tests.

---

## 👤 Autor
* **Rodrigo Jara** - *Desarrollo integral de Backend, Testing y estrategia de Dockerización.*