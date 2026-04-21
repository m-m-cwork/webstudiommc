# 🌐 WebStudioMMC - Solución Profesional para Crear Sitios Web

## 📋 Descripción del Proyecto

**WebStudioMMC** es una plataforma completa y profesional diseñada para crear sitios web de alta calidad para empresas pequeñas, portafolios personales y páginas privadas. 

Este proyecto combina:
- **Frontend moderno** con HTML5, CSS3 y JavaScript vanilla
- **Backend robusto** con Node.js y Express
- **Base de datos** con PostgreSQL
- **Hosting en Vercel** para despliegue profesional
- **Dominio personalizado** (webstudiommc.com)

---

## 🎯 Objetivo de Aprendizaje

Este proyecto está estructurado para que **aprendas desarrollo web profesional desde cero**, entendiendo cada línea de código a través de comentarios educativos detallados.

> **Filosofía:** Es mejor empezar con lo difícil correctamente, que fácil pero con malos hábitos.

---

## 📁 Estructura del Proyecto

```
webstudiommc/
├── 📄 README.md                    # Este archivo
├── 📄 .gitignore                   # Archivos ignorados por Git
├── 📄 .env.example                 # Variables de entorno (ejemplo)
│
├── 📁 frontend/                    # Código del lado del cliente
│   ├── 📁 public/
│   │   ├── 📄 index.html          # Página principal
│   │   ├── 📁 assets/
│   │   │   ├── 📁 css/
│   │   │   │   ├── 📄 styles.css           # Estilos principales
│   │   │   │   ├── 📄 responsive.css       # Media queries para móvil
│   │   │   │   └── 📄 variables.css        # Colores y fuentes globales
│   │   │   ├── 📁 js/
│   │   │   │   ├── 📄 main.js              # Lógica principal
│   │   │   │   ├── 📄 form-handler.js      # Manejo de formularios
│   │   │   │   └── 📄 api-client.js        # Comunicación con backend
│   │   │   └── 📁 images/                  # Imágenes y logos
│   └── 📄 package.json            # Dependencias del frontend
│
├── 📁 backend/                     # Código del lado del servidor
│   ├── 📄 server.js                # Archivo principal del servidor
│   ├── 📁 routes/                  # Rutas de la API
│   │   ├── 📄 auth.routes.js       # Autenticación
│   │   ├── 📄 portfolio.routes.js  # Gestión de portafolios
│   │   └── 📄 contact.routes.js    # Formulario de contacto
│   ├── 📁 controllers/             # Lógica de negocio
│   │   ├── 📄 auth.controller.js
│   │   ├── 📄 portfolio.controller.js
│   │   └── 📄 contact.controller.js
│   ├── 📁 models/                  # Modelos de datos
│   │   ├── 📄 User.js
│   │   ├── 📄 Portfolio.js
│   │   └── 📄 Contact.js
│   ├── 📁 config/                  # Configuración
│   │   ├── 📄 database.js          # Conexión a PostgreSQL
│   │   ├── 📄 auth.js              # Configuración de autenticación
│   │   └── 📄 cors.js              # CORS para comunicación frontend-backend
│   ├── 📁 middleware/              # Funciones intermedias
│   │   ├── 📄 auth.middleware.js   # Verificación de tokens
│   │   └── 📄 error.middleware.js  # Manejo de errores
│   └── 📄 package.json            # Dependencias del backend
│
├── 📁 database/                    # Scripts de base de datos
│   ├── 📄 schema.sql               # Estructura de las tablas
│   └── 📄 seeds.sql                # Datos de ejemplo
│
├── 📁 config/                      # Configuración general
│   └── 📄 .env.example             # Variables de entorno (plantilla)
│
└── 📁 docs/                        # Documentación adicional
    ├── 📄 SETUP.md                 # Guía de instalación
    ├── 📄 API.md                   # Documentación de API
    └── 📄 DEPLOYMENT.md            # Guía de despliegue en Vercel
```

---

## 🚀 Inicio Rápido

### Requisitos Previos
- **Node.js** v16+ ([Descargar](https://nodejs.org/))
- **Git** ([Descargar](https://git-scm.com/))
- **PostgreSQL** v12+ ([Descargar](https://www.postgresql.org/))
- **Cuenta en GitHub** (Ya tienes)
- **Cuenta en Vercel** ([Crear cuenta](https://vercel.com))
- **Cuenta en Namecheap** (Ya tienes - webstudiommc.com)

### Pasos de Instalación

#### 1️⃣ Clonar el Repositorio
```bash
git clone https://github.com/CriptoCronik/webstudiommc.git
cd webstudiommc
```

#### 2️⃣ Configurar Variables de Entorno
```bash
# Copiar archivo de ejemplo
cp config/.env.example .env

# Editar .env con tus datos
# Necesitarás:
# - DATABASE_URL: Conexión a PostgreSQL
# - JWT_SECRET: Clave para tokens
# - NODE_ENV: development o production
```

#### 3️⃣ Instalar Dependencias del Backend
```bash
cd backend
npm install
```

#### 4️⃣ Instalar Dependencias del Frontend
```bash
cd ../frontend
npm install
cd ..
```

#### 5️⃣ Configurar Base de Datos
```bash
# Crear base de datos
createdb webstudiommc

# Ejecutar schema
psql webstudiommc < database/schema.sql

# (Opcional) Agregar datos de ejemplo
psql webstudiommc < database/seeds.sql
```

#### 6️⃣ Iniciar el Servidor de Desarrollo
```bash
# Terminal 1 - Backend (Puerto 5000)
cd backend
npm start

# Terminal 2 - Frontend (Puerto 3000)
cd frontend
npm start
```

---

## 📚 Recursos de Aprendizaje

### Conceptos Clave que Aprenderás

1. **Frontend:**
   - HTML5 semántico y accesibilidad
   - CSS3: Flexbox, Grid, variables CSS
   - JavaScript moderno: ES6+, Fetch API
   - Diseño responsivo (Mobile First)

2. **Backend:**
   - Express.js: Rutas, middlewares, controladores
   - JWT: Autenticación y autorización
   - RESTful API: Buenas prácticas
   - PostgreSQL: Diseño de esquemas, queries

3. **Herramientas Profesionales:**
   - Git y GitHub: Versionado de código
   - Vercel: Despliegue automático
   - Variables de entorno: Seguridad
   - Dominio personalizado: SEO y marca

---

## 🔐 Seguridad

- **Nunca** compartas tu archivo `.env` en GitHub (está en `.gitignore`)
- **Nunca** hardcodes credenciales en el código
- Usa variables de entorno para datos sensibles
- Las contraseñas se encriptan con bcrypt
- Los tokens JWT expiran automáticamente

---

## 📞 Contacto y Soporte

Para dudas sobre el código, estructura o conceptos:
- Revisa los comentarios detallados en cada archivo
- Abre una issue en GitHub
- Consulta la documentación en `/docs`

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Última actualización:** Abril 2026  
**Versión:** 1.0.0 - Fase Inicial de Desarrollo