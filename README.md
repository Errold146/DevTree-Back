# 🌳 DevTree - Backend API

<div align="center">

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![License](https://img.shields.io/badge/license-ISC-green.svg)

Backend API RESTful para DevTree - Una plataforma para gestionar y compartir todos tus enlaces de redes sociales en un solo lugar.

[Características](#-características) •
[Tecnologías](#-tecnologías) •
[Instalación](#-instalación) •
[API Endpoints](#-api-endpoints) •
[Estructura](#-estructura-del-proyecto)

</div>

---

## 📋 Sobre el Proyecto

**DevTree Backend v2.0.0** es la API REST que impulsa la plataforma DevTree. Permite a los usuarios crear perfiles personalizados, gestionar múltiples enlaces de redes sociales, y compartir todo a través de un único handle personalizado.

> **Nota:** Esta es la versión 2.0.0 del proyecto. La versión 1.0.0 no está disponible públicamente.

## ✨ Características

- 🔐 **Autenticación JWT** - Sistema seguro de autenticación con tokens
- 👤 **Gestión de Usuarios** - Registro, login y actualización de perfiles
- 🔍 **Búsqueda de Handles** - Verifica disponibilidad de nombres de usuario
- 📸 **Upload de Imágenes** - Integración con Cloudinary para imágenes de perfil
- 🔒 **Validación de Datos** - Validación robusta con Express Validator
- 🌐 **CORS Configurado** - Control de acceso entre orígenes
- 🎨 **Handles Personalizados** - URLs amigables con slugs únicos
- 📦 **Base de Datos MongoDB** - Almacenamiento escalable y flexible

## 🛠️ Tecnologías

### Core
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

### Base de Datos
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)

### Dependencias Principales

| Dependencia | Versión | Propósito |
|-------------|---------|-----------|
| **express** | ^5.2.1 | Framework web para Node.js |
| **mongoose** | ^9.1.0 | ODM para MongoDB |
| **jsonwebtoken** | ^9.0.3 | Autenticación con JWT |
| **bcrypt** | ^6.0.0 | Hash de contraseñas |
| **cloudinary** | ^2.8.0 | Gestión de imágenes en la nube |
| **express-validator** | ^7.3.1 | Validación de datos de entrada |
| **cors** | ^2.8.5 | Configuración CORS |
| **formidable** | ^3.5.4 | Procesamiento de formularios multipart |
| **dotenv** | ^17.2.3 | Variables de entorno |
| **slug** | ^11.0.1 | Generación de slugs |

## 📦 Instalación

### Prerrequisitos

- Node.js >= 18.0.0
- npm o yarn
- MongoDB (local o Atlas)
- Cuenta de Cloudinary (para imágenes)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/Errold146/DevTree-Back.git
cd devtree-backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto:

```env
# Database
DATABASE_URL=mongodb://localhost:27017/devtree
# O para MongoDB Atlas:
# DATABASE_URL=mongodb+srv://usuario:password@cluster.mongodb.net/devtree

# Server
PORT=4000

# JWT
JWT_SECRET=tu_secreto_super_seguro_aqui

# Cloudinary
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret

# CORS
FRONTEND_URL=http://localhost:5173
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

5. **Compilar para producción**
```bash
npm run build
npm start
```

## 🚀 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo con hot-reload |
| `npm run dev:api` | Inicia el servidor en modo desarrollo (API mode) |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm start` | Ejecuta el servidor compilado en producción |

## 🔌 API Endpoints

### Autenticación

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Registrar nuevo usuario | ❌ |
| POST | `/auth/login` | Iniciar sesión | ❌ |

**POST /auth/register**
```json
{
  "handle": "usuario_ejemplo",
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

**POST /auth/login**
```json
{
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

### Usuario

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/user` | Obtener perfil del usuario actual | ✅ |
| PATCH | `/user` | Actualizar perfil del usuario | ✅ |
| POST | `/user/image` | Subir imagen de perfil | ✅ |

**PATCH /user**
```json
{
  "handle": "nuevo_handle",
  "name": "Nuevo Nombre",
  "description": "Descripción del perfil",
  "links": [
    {
      "name": "github",
      "url": "https://github.com/usuario"
    }
  ]
}
```

### Búsqueda y Perfiles Públicos

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/search` | Buscar disponibilidad de handle | ❌ |
| GET | `/:handle` | Obtener perfil público por handle | ❌ |

**POST /search**
```json
{
  "handle": "usuario_a_buscar"
}
```

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── config/              # Configuraciones
│   │   ├── cloudinaty.ts    # Config de Cloudinary
│   │   ├── cors.ts          # Config de CORS
│   │   └── db.ts            # Conexión a MongoDB
│   │
│   ├── handlers/            # Controladores de rutas
│   │   └── index.ts         # Handlers principales
│   │
│   ├── middleware/          # Middlewares
│   │   ├── auth.ts          # Autenticación JWT
│   │   └── validation.ts    # Validación de datos
│   │
│   ├── models/              # Modelos de Mongoose
│   │   └── User.ts          # Modelo de Usuario
│   │
│   ├── utils/               # Utilidades
│   │   ├── auth.ts          # Helpers de autenticación
│   │   └── jwt.ts           # Helpers de JWT
│   │
│   ├── index.ts             # Punto de entrada
│   ├── router.ts            # Definición de rutas
│   └── server.ts            # Configuración de Express
│
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Autenticación

La API utiliza **JSON Web Tokens (JWT)** para la autenticación. 

### Uso del Token

Incluye el token en el header `Authorization` de tus peticiones:

```
Authorization: Bearer <tu_token_jwt>
```

### Flujo de Autenticación

1. El usuario se registra o inicia sesión
2. El servidor devuelve un JWT válido
3. El cliente incluye el token en las peticiones protegidas
4. El middleware `authenticate` valida el token
5. Si es válido, se permite el acceso al endpoint

## 🌐 Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `DATABASE_URL` | URL de conexión a MongoDB | `mongodb://localhost:27017/devtree` |
| `PORT` | Puerto del servidor | `4000` |
| `JWT_SECRET` | Secreto para firmar JWT | `mi_secreto_super_seguro` |
| `CLOUDINARY_CLOUD_NAME` | Nombre de cloud en Cloudinary | `mi-cloud` |
| `CLOUDINARY_API_KEY` | API Key de Cloudinary | `123456789012345` |
| `CLOUDINARY_API_SECRET` | API Secret de Cloudinary | `abcdef123456` |
| `FRONTEND_URL` | URL del frontend (CORS) | `http://localhost:5173` |

## 🧪 Validación de Datos

Se utiliza **express-validator** para validar todos los datos de entrada:

- ✅ Validación de tipos de datos
- ✅ Validación de formato de email
- ✅ Longitud mínima de contraseñas (8 caracteres)
- ✅ Campos requeridos
- ✅ Mensajes de error personalizados

## 📝 Modelo de Datos

### User Schema

```typescript
{
  handle: string (único, requerido)
  name: string (requerido)
  email: string (único, requerido)
  password: string (hasheado, requerido)
  description: string (opcional)
  image: string (URL, opcional)
  links: Array<{
    name: string,
    url: string,
    enabled: boolean
  }>
}
```

## 🚀 Deployment

### Recomendaciones para Producción

1. **Variables de Entorno**: Configura todas las variables en tu servicio de hosting
2. **MongoDB Atlas**: Utiliza MongoDB Atlas para la base de datos en producción
3. **Cloudinary**: Configura correctamente las credenciales de Cloudinary
4. **HTTPS**: Asegúrate de usar HTTPS en producción
5. **CORS**: Actualiza `FRONTEND_URL` con la URL de producción del frontend

### Plataformas Recomendadas

- **Railway** 🚂
- **Render** 🎨
- **Heroku** 💜
- **Digital Ocean** 🌊
- **AWS** ☁️

## 👨‍💻 Autor

**Errold Núñes Sánchez**

## ✉️ Contacto
[![GitHub](https://img.shields.io/badge/GitHub-Errold146-181717?logo=github)](https://github.com/Errold146)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ErroldNúñezS-0A66C2?logo=linkedin)](https://linkedin.com/in/errold-núñez-sánchez) 
[![Email](https://img.shields.io/badge/Email-ErroldNúñezS-D14836?logo=gmail)](mailto:errold222@gmail.com)

## 📄 Licencia

ISC

---

<div align="center">
  
**DevTree Backend v2.0.0** - Construido con ❤️ usando Node.js y TypeScript

</div>
