# 📋 API REST CRUD - Experiencias Profesionales

![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![Express](https://img.shields.io/badge/Express-4.18+-blue)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

Sistema de gestión de experiencias profesionales desarrollado con Node.js, Express.js y MySQL. Implementa operaciones CRUD completas (Create, Read, Update, Delete) para administrar la información de currículum vitae de manera eficiente.

---

## 👨‍💻 Autor

**Jairo Alonso Osorio Cruz**
- 🎓 QA Engineer | Test Automation Specialist
- 📍 San Pelayo, Córdoba, Colombia
- 📧 Email: osoriocruzjairo@gmail.com
- 📱 Teléfono: +573008988484
- 💼 LinkedIn: [jairo-osorio-c](https://www.linkedin.com/in/jairo-osorio-c-8461061b3/)
- 🐙 GitHub: [JOsorioCruz](https://github.com/JOsorioCruz)

---

## 📑 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Uso](#-uso)
- [API Endpoints](#-api-endpoints)
- [Interfaz Web](#-interfaz-web)
- [Testing con Postman](#-testing-con-postman)
- [Solución de Problemas](#-solución-de-problemas)
- [Contribución](#-contribución)
- [Licencia](#-licencia)

---

## ✨ Características

- ✅ **CRUD Completo**: Crear, Leer, Actualizar y Eliminar experiencias profesionales
- ✅ **API RESTful**: Arquitectura REST con endpoints bien definidos
- ✅ **Base de Datos MySQL**: Persistencia de datos con creación automática de DB y tablas
- ✅ **Interfaz Web**: Frontend moderno y responsivo
- ✅ **Validación de Datos**: Validación en backend y frontend
- ✅ **Manejo de Errores**: Respuestas consistentes y manejo robusto de errores
- ✅ **CORS Habilitado**: Acceso desde diferentes orígenes
- ✅ **Código Modular**: Arquitectura MVC (Model-View-Controller)
- ✅ **Variables de Entorno**: Configuración segura con dotenv
- ✅ **Hot Reload**: Recarga automática en desarrollo con nodemon

---

## 🛠 Tecnologías

### Backend
- **Node.js** (v18+) - Runtime de JavaScript
- **Express.js** (v4.18+) - Framework web para Node.js
- **MySQL2** - Cliente MySQL con soporte para Promises
- **dotenv** - Gestión de variables de entorno
- **cors** - Middleware para habilitar CORS

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Flexbox y Grid
- **JavaScript ES6** - Programación asíncrona con Fetch API

### Herramientas de Desarrollo
- **nodemon** - Auto-reinicio del servidor en desarrollo
- **WebStorm** - IDE utilizado para el desarrollo
- **Postman** - Testing de API

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### macOS (usado en este proyecto):

```bash
# Node.js y npm
brew install node

# MySQL
brew install mysql
brew services start mysql

# Verificar instalaciones
node --version   # Debe mostrar v18 o superior
npm --version    # Debe mostrar v9 o superior
mysql --version  # Debe mostrar MySQL 8.0 o superior
```

### Windows:

- Descargar e instalar [Node.js](https://nodejs.org/)
- Descargar e instalar [MySQL](https://dev.mysql.com/downloads/installer/)

---

## 🚀 Instalación

### 1. Clonar o Crear el Proyecto

```bash
# Crear carpeta del proyecto
mkdir cv-experiences-api
cd cv-experiences-api

# Inicializar proyecto npm
npm init -y
```

### 2. Instalar Dependencias

```bash
# Dependencias de producción
npm install express mysql2 dotenv cors

# Dependencias de desarrollo
npm install --save-dev nodemon
```

### 3. Crear Estructura de Carpetas

```bash
mkdir -p src/config src/controllers src/models src/routes public
```

### 4. Crear Archivos del Proyecto

Crea los siguientes archivos con su contenido correspondiente:

```
cv-experiences-api/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de MySQL
│   ├── controllers/
│   │   └── experienceController.js  # Lógica de negocio
│   ├── models/
│   │   └── experienceModel.js   # Modelo de datos
│   ├── routes/
│   │   └── experienceRoutes.js  # Definición de rutas
│   └── app.js                   # Configuración de Express
├── public/
│   └── index.html               # Interfaz web
├── .env                         # Variables de entorno
├── .gitignore                   # Archivos a ignorar en Git
├── server.js                    # Punto de entrada
├── package.json                 # Dependencias del proyecto
└── README.md                    # Documentación
```

---

## ⚙️ Configuración

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Puerto del servidor
PORT=3000

# Configuración de MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password_mysql
DB_NAME=cv_database
DB_PORT=3306
```

⚠️ **IMPORTANTE**:
- Reemplaza `tu_password_mysql` con tu contraseña de MySQL
- Si MySQL no tiene contraseña, deja el campo vacío: `DB_PASSWORD=`

### 2. Configurar MySQL (Primera vez)

```bash
# Iniciar sesión en MySQL
mysql -u root -p

# Opcional: Si necesitas crear un usuario
CREATE USER 'tu_usuario'@'localhost' IDENTIFIED BY 'tu_password';
GRANT ALL PRIVILEGES ON *.* TO 'tu_usuario'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Nota**: La base de datos y las tablas se crean automáticamente al iniciar el servidor.

### 3. Actualizar package.json

Agrega los scripts en tu `package.json`:

```json
{
  "name": "cv-experiences-api",
  "version": "1.0.0",
  "description": "API REST para gestionar experiencias profesionales",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": ["api", "rest", "express", "mysql", "crud"],
  "author": "Jairo Osorio Cruz",
  "license": "MIT"
}
```

### 4. Crear .gitignore

```gitignore
# Node modules
node_modules/

# Variables de entorno
.env

# Logs
*.log
npm-debug.log*

# IDE
.idea/
.vscode/
*.swp
*.swo
*~

# Sistema operativo
.DS_Store
Thumbs.db

# Build
dist/
build/
```

---

## 📁 Estructura del Proyecto

```
cv-experiences-api/
│
├── src/                          # Código fuente
│   ├── config/
│   │   └── database.js          # Conexión y configuración de MySQL
│   │
│   ├── controllers/
│   │   └── experienceController.js  # Controladores (lógica de negocio)
│   │
│   ├── models/
│   │   └── experienceModel.js   # Modelos (interacción con BD)
│   │
│   ├── routes/
│   │   └── experienceRoutes.js  # Definición de endpoints
│   │
│   └── app.js                   # Configuración de Express
│
├── public/                       # Archivos estáticos
│   └── index.html               # Interfaz web
│
├── .env                         # Variables de entorno (no subir a Git)
├── .gitignore                   # Archivos ignorados por Git
├── server.js                    # Punto de entrada de la aplicación
├── package.json                 # Dependencias y scripts
└── README.md                    # Documentación del proyecto
```

### Arquitectura MVC

El proyecto sigue el patrón **Modelo-Vista-Controlador (MVC)**:

- **Model** (`experienceModel.js`): Maneja la lógica de datos y consultas SQL
- **View** (`index.html`): Interfaz de usuario
- **Controller** (`experienceController.js`): Lógica de negocio y manejo de peticiones
- **Routes** (`experienceRoutes.js`): Define los endpoints de la API

---

## 💻 Uso

### Iniciar el Servidor

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

Deberías ver en consola:

```
✅ Base de datos 'cv_database' verificada/creada
✅ Tabla "experiences" verificada/creada
✅ Conexión a MySQL establecida correctamente

🚀 Servidor corriendo en http://localhost:3000
📚 Documentación disponible en http://localhost:3000

⚡ Endpoints disponibles:
   GET    http://localhost:3000/api/experiences
   GET    http://localhost:3000/api/experiences/:id
   POST   http://localhost:3000/api/experiences
   PUT    http://localhost:3000/api/experiences/:id
   DELETE http://localhost:3000/api/experiences/:id
```

### Acceder a la Aplicación

- **Interfaz Web**: http://localhost:3000
- **API Info**: http://localhost:3000/api
- **Experiencias**: http://localhost:3000/api/experiences

---

## 🌐 API Endpoints

### Base URL
```
http://localhost:3000/api/experiences
```

### 1. Obtener Todas las Experiencias

**GET** `/api/experiences`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "position": "QA Engineer",
      "company": "Rebus (BTI)",
      "start_date": "Oct 2024",
      "end_date": "June 2025",
      "description": "Web and mobile test automation with WebdriverIO and Appium",
      "technologies": "WebdriverIO, Appium, JavaScript, K6, AWS, Postman",
      "created_at": "2025-01-08T10:30:00.000Z",
      "updated_at": "2025-01-08T10:30:00.000Z"
    }
  ]
}
```

### 2. Obtener Experiencia por ID

**GET** `/api/experiences/:id`

**Parámetros:**
- `id` (número): ID de la experiencia

**Ejemplo:** `GET /api/experiences/1`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "position": "QA Engineer",
    "company": "Rebus (BTI)",
    "start_date": "Oct 2024",
    "end_date": "June 2025",
    "description": "Web and mobile test automation",
    "technologies": "WebdriverIO, Appium",
    "created_at": "2025-01-08T10:30:00.000Z",
    "updated_at": "2025-01-08T10:30:00.000Z"
  }
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Experiencia con ID 999 no encontrada"
}
```

### 3. Crear Nueva Experiencia

**POST** `/api/experiences`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "position": "QA Engineer",
  "company": "Rebus (BTI)",
  "start_date": "Oct 2024",
  "end_date": "June 2025",
  "description": "Web and mobile test automation with WebdriverIO and Appium in shared environments",
  "technologies": "WebdriverIO, Appium, JavaScript, K6, AWS, Postman, PostgreSQL"
}
```

**Campos Requeridos:**
- `position` ✅
- `company` ✅
- `start_date` ✅
- `description` ✅

**Campos Opcionales:**
- `end_date`
- `technologies`

**Respuesta Exitosa (201):**
```json
{
  "success": true,
  "message": "Experiencia creada exitosamente",
  "data": {
    "id": 1,
    "position": "QA Engineer",
    "company": "Rebus (BTI)",
    "start_date": "Oct 2024",
    "end_date": "June 2025",
    "description": "Web and mobile test automation",
    "technologies": "WebdriverIO, Appium, JavaScript",
    "created_at": "2025-01-08T10:30:00.000Z",
    "updated_at": "2025-01-08T10:30:00.000Z"
  }
}
```

**Respuesta Error (400):**
```json
{
  "success": false,
  "message": "Faltan campos requeridos: position, company, start_date, description"
}
```

### 4. Actualizar Experiencia

**PUT** `/api/experiences/:id`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "position": "Senior QA Engineer",
  "company": "Rebus (BTI)",
  "start_date": "Oct 2024",
  "end_date": "Present",
  "description": "Web and mobile test automation - Updated description",
  "technologies": "WebdriverIO, Appium, JavaScript, K6, AWS"
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "Experiencia actualizada exitosamente",
  "data": {
    "id": 1,
    "position": "Senior QA Engineer",
    "company": "Rebus (BTI)",
    "start_date": "Oct 2024",
    "end_date": "Present",
    "description": "Web and mobile test automation - Updated",
    "technologies": "WebdriverIO, Appium, JavaScript",
    "created_at": "2025-01-08T10:30:00.000Z",
    "updated_at": "2025-01-08T11:45:00.000Z"
  }
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Experiencia con ID 999 no encontrada"
}
```

### 5. Eliminar Experiencia

**DELETE** `/api/experiences/:id`

**Ejemplo:** `DELETE /api/experiences/1`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "Experiencia eliminada exitosamente"
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Experiencia con ID 999 no encontrada"
}
```

---

## 🎨 Interfaz Web

### Características de la Interfaz

La interfaz web incluida proporciona:

1. **Dashboard Principal**
    - Información del desarrollador (Jairo Osorio Cruz)
    - Descripción del proyecto y tecnologías utilizadas
    - Estadísticas en tiempo real

2. **Gestión de Experiencias**
    - Formulario para crear/editar experiencias
    - Lista visual de todas las experiencias
    - Acciones rápidas: Editar y Eliminar
    - Validación de campos en tiempo real

3. **Características Técnicas**
    - Diseño responsivo (móvil, tablet, desktop)
    - Alertas visuales para acciones
    - Loading states durante peticiones
    - Manejo de errores de conexión
    - Estado de la API en tiempo real

### Capturas de la Interfaz

La interfaz incluye:

- ✅ Header con información profesional
- ✅ Badge de tecnologías utilizadas
- ✅ Formulario de creación/edición
- ✅ Lista de experiencias con cards
- ✅ Panel de estadísticas
- ✅ Botones de acción (Editar/Eliminar)
- ✅ Mensajes de confirmación

### Uso de la Interfaz

1. **Abrir la interfaz**: http://localhost:3000
2. **Agregar experiencia**: Llenar el formulario y click en "Guardar"
3. **Editar**: Click en el botón "✏️ Editar"
4. **Eliminar**: Click en "🗑️ Eliminar" (con confirmación)
5. **Ver detalles**: Toda la información se muestra en cards

---

## 🧪 Testing con Postman

### Configurar Colección en Postman

#### 1. Crear Nueva Colección

1. Abre Postman
2. Click en "New Collection"
3. Nombre: `CV Experiences API`
4. Descripción: `API para gestionar experiencias profesionales`

#### 2. Configurar Variables de Colección

Variables:
```
baseUrl = http://localhost:3000/api/experiences
```

### Requests de Ejemplo

#### GET - Obtener Todas las Experiencias

```
GET {{baseUrl}}
```

**Tests (Tab Tests):**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has success field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('success');
    pm.expect(jsonData.success).to.be.true;
});

pm.test("Response has data array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('data');
    pm.expect(jsonData.data).to.be.an('array');
});
```

#### GET - Obtener por ID

```
GET {{baseUrl}}/1
```

#### POST - Crear Experiencia

```
POST {{baseUrl}}
Content-Type: application/json

Body (raw JSON):
{
  "position": "QA Engineer",
  "company": "Rebus (BTI)",
  "start_date": "Oct 2024",
  "end_date": "June 2025",
  "description": "Web and mobile test automation with WebdriverIO and Appium in shared environments. Participation in regression, smoke, and performance testing with K6.",
  "technologies": "WebdriverIO, Appium, JavaScript, K6, AWS, Postman, PostgreSQL, REST API"
}
```

**Tests:**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Experience created successfully", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
    pm.expect(jsonData.data).to.have.property('id');
    
    // Guardar ID para usar en otros requests
    pm.collectionVariables.set("experienceId", jsonData.data.id);
});
```

#### PUT - Actualizar Experiencia

```
PUT {{baseUrl}}/{{experienceId}}
Content-Type: application/json

Body (raw JSON):
{
  "position": "Senior QA Engineer",
  "company": "Rebus (BTI)",
  "start_date": "Oct 2024",
  "end_date": "Present",
  "description": "Lead QA Engineer - Web and mobile test automation",
  "technologies": "WebdriverIO, Appium, JavaScript, K6, AWS, CI/CD"
}
```

#### DELETE - Eliminar Experiencia

```
DELETE {{baseUrl}}/{{experienceId}}
```

**Tests:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Experience deleted successfully", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
    pm.expect(jsonData.message).to.include('eliminada');
});
```

### Exportar/Importar Colección

Para compartir tu colección de Postman:

1. Click derecho en la colección → Export
2. Selecciona "Collection v2.1"
3. Guarda el archivo JSON
4. Compártelo o impórtalo en otro Postman

---

## 🐛 Solución de Problemas

### Error: Cannot connect to MySQL

**Síntoma:**
```
❌ Error al crear la base de datos: connect ECONNREFUSED
```

**Soluciones:**

1. **Verificar que MySQL esté corriendo:**
```bash
# macOS
brew services list
brew services start mysql

# Linux
sudo systemctl status mysql
sudo systemctl start mysql

# Windows
# Verificar en Servicios de Windows
```

2. **Verificar credenciales en .env:**
```env
DB_USER=root
DB_PASSWORD=tu_password_correcta
DB_HOST=localhost
DB_PORT=3306
```

3. **Probar conexión manual:**
```bash
mysql -u root -p
# Si funciona, las credenciales son correctas
```

### Error: Cannot find module

**Síntoma:**
```
Error: Cannot find module './routes/experienceRoutes'
```

**Solución:**

1. Verifica que todos los archivos existan:
```bash
ls -R src/
```

2. Verifica que los archivos tengan contenido:
```bash
cat src/routes/experienceRoutes.js
```

3. Recrea la estructura:
```bash
mkdir -p src/{config,controllers,models,routes}
```

### Error: Port 3000 already in use

**Síntoma:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Soluciones:**

1. **Cambiar el puerto en .env:**
```env
PORT=3001
```

2. **O matar el proceso en el puerto 3000:**
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### La interfaz no carga

**Síntoma:**
Al abrir http://localhost:3000 aparece error 404 o página en blanco.

**Soluciones:**

1. **Verificar que index.html esté en public/:**
```bash
ls public/
# Debe mostrar: paginaWeb_apis.html
```

2. **Verificar que app.js sirva archivos estáticos:**
```javascript
app.use(express.static('public'));
```

3. **Verificar consola del navegador:**
- Presiona F12
- Ve a la pestaña "Console"
- Busca errores de CORS o conexión

### CORS Error en el navegador

**Síntoma:**
```
Access to fetch at 'http://localhost:3000/api/experiences' from origin 'null' has been blocked by CORS policy
```

**Solución:**

Verifica que CORS esté habilitado en `app.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

### Base de datos no se crea automáticamente

**Síntoma:**
El servidor inicia pero no crea la base de datos.

**Solución:**

1. **Crear manualmente:**
```bash
mysql -u root -p
```

```sql
CREATE DATABASE IF NOT EXISTS cv_database;
USE cv_database;
SHOW TABLES;
```

2. **Verificar permisos del usuario:**
```sql
GRANT ALL PRIVILEGES ON cv_database.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guía de Estilo

- Usa nombres descriptivos para variables y funciones
- Comenta código complejo
- Sigue las convenciones de JavaScript (camelCase)
- Añade tests para nuevas funcionalidades

---


## 📞 Contacto

**Jairo Alonso Osorio Cruz**

- 📧 Email: osoriocruzjairo@gmail.com
- 💼 LinkedIn: [linkedin.com/in/jairo-osorio-c-8461061b3](https://www.linkedin.com/in/jairo-osorio-c-8461061b3/)
- 🐙 GitHub: [github.com/JOsorioCruz](https://github.com/JOsorioCruz)
- 📱 Teléfono: +573008988484
- 📍 Ubicación: San Pelayo, Córdoba, Colombia

---

## 📚 Recursos Adicionales

### Documentación Oficial

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [REST API Best Practices](https://restfulapi.net/)

### Tutoriales Recomendados

- [Node.js & Express Tutorial](https://www.youtube.com/watch?v=Oe421EPjeBE)
- [MySQL con Node.js](https://www.w3schools.com/nodejs/nodejs_mysql.asp)
- [REST API Design](https://www.restapitutorial.com/)

### Herramientas Útiles

- [Postman](https://www.postman.com/) - Testing de APIs
- [MySQL Workbench](https://www.mysql.com/products/workbench/) - GUI para MySQL
- [WebStorm](https://www.jetbrains.com/webstorm/) - IDE para desarrollo web
- [Thunder Client](https://www.thunderclient.com/) - Extensión VS Code para API testing

---

## 📊 Base de Datos

### Esquema de la Tabla `experiences`

```sql
CREATE TABLE experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    position VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    start_date VARCHAR(50) NOT NULL,
    end_date VARCHAR(50),
    description TEXT NOT NULL,
    technologies TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Campos

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| id | INT | ID único auto-incremental | ✅ (AUTO) |
| position | VARCHAR(255) | Cargo o posición | ✅ |
| company | VARCHAR(255) | Nombre de la empresa | ✅ |
| start_date | VARCHAR(50) | Fecha de inicio | ✅ |
| end_date | VARCHAR(50) | Fecha de finalización | ❌ |
| description | TEXT | Descripción de responsabilidades | ✅ |
| technologies | TEXT | Tecnologías utilizadas | ❌ |
| created_at | TIMESTAMP | Fecha de creación del registro | ✅ (AUTO) |
| updated_at | TIMESTAMP | Fecha de última actualización | ✅ (AUTO) |

---

## ✅ Checklist de Desarrollo

- [x] Configuración inicial del proyecto
- [x] Instalación de dependencias
- [x] Configuración de MySQL
- [x] Creación de modelos
- [x] Creación de controladores
- [x] Configuración de rutas
- [x] Implementación de CRUD completo
- [x] Manejo de errores
- [x] Validación de datos
- [x] Interfaz web
- [x] Testing manual con Postman
- [x] Documentación completa
- [ ] Tests automatizados
- [ ] Deploy en producción

---

<div align="center">

**⭐ Si este proyecto te fue útil, considera darle una estrella ⭐**

Desarrollado con ❤️ por [Jairo Osorio Cruz](https://github.com/JOsorioCruz)

© 2025 - Todos los derechos reservados

</div>