# Venture Student

Sistema de gestión para estudiantes con interfaz moderna y funcionalidades completas de autenticación y gestión de perfiles.

## 🚀 Características

- 🔐 **Autenticación**: Login seguro con Supabase Auth
- 👤 **Gestión de Perfiles**: Creación y edición de perfiles de estudiante
- 📱 **Responsive**: Diseño adaptable a todos los dispositivos
- 🎨 **UI Moderna**: Interfaz construida con React, TypeScript, y Tailwind CSS
- ⚡ **API Robusta**: Backend con Node.js y Express
- 🔄 **Estado Sincronizado**: Manejo de estado con React hooks
- 📊 **Dashboard**: Panel de control personalizado para estudiantes

## 🛠️ Tecnologías

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework CSS
- **Vite** - Herramienta de desarrollo
- **Radix UI** - Componentes accesibles
- **React Router DOM** - Enrutamiento

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **Supabase** - Base de datos y autenticación
- **CORS** - Cross-Origin Resource Sharing
- **PostgreSQL** - Base de datos relacional

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn
- Docker (opcional para contenedores)
- Cuenta de Supabase

## ⚡ Instalación Rápida

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/venture-student.git
cd venture-student
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus configuraciones de Supabase:
```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anon_de_supabase
SUPABASE_URL=tu_url_de_supabase
SUPABASE_SERVICE_KEY=tu_clave_de_servicio_de_supabase
```

### 3. Instalar dependencias

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
cd ..
```

### 4. Configurar la base de datos

Ejecuta las migraciones en tu proyecto de Supabase:
```sql
-- Tabla de perfiles de usuario
CREATE TABLE IF NOT EXISTS user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    date_of_birth DATE,
    address TEXT,
    enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile" ON user_profiles
    FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 🚀 Desarrollo

### Modo de desarrollo (con servicios separados)

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

### Usando Docker Compose

```bash
docker-compose up --build
```

### URLs de desarrollo:
- Frontend: http://localhost:3002
- Backend: http://localhost:7000

## 🏗️ Estructura del Proyecto

```
venture-student/
├── src/                    # Código fuente del frontend
│   ├── components/        # Componentes React
│   ├── hooks/            # Hooks personalizados
│   ├── lib/              # Utilidades y configuraciones
│   ├── pages/            # Páginas de la aplicación
│   └── types/            # Definiciones de TypeScript
├── backend/              # Código del backend
│   ├── src/              # Código fuente del backend
│   ├── routes/           # Rutas de la API
│   └── middleware/       # Middleware personalizado
├── public/               # Archivos estáticos
├── docker-compose.yml    # Configuración de Docker
└── package.json          # Dependencias del frontend
```

## 🔧 Scripts Disponibles

### Frontend
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run preview      # Previsualizar build de producción
npm run lint         # Linter
```

### Backend
```bash
cd backend
npm run dev          # Servidor de desarrollo con nodemon
npm run start        # Servidor de producción
npm test             # Ejecutar tests
```

## 🐳 Docker

### Construcción de imagen
```bash
docker build -t venture-student .
```

### Ejecutar con Docker Compose
```bash
docker-compose up --build
```

### Variables de entorno para Docker
```bash
# Crear archivo .env con las variables necesarias
cp .env.example .env
```

## 🌐 Deployment

### Vercel (Frontend)
1. Conecta tu repositorio con Vercel
2. Configura las variables de entorno en Vercel
3. Deploy automático con cada push a main

### Railway/Render (Backend)
1. Conecta tu repositorio
2. Configura las variables de entorno
3. Deploy automático

### Docker (Full Stack)
```bash
# Para producción
docker-compose -f docker-compose.prod.yml up -d
```

## 🔒 Configuración de Supabase

### 1. Crear proyecto en Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Copia la URL y las claves API

### 2. Configurar autenticación
En el dashboard de Supabase:
- Activa Email authentication
- Configura redirect URLs para desarrollo y producción
- Ajusta configuraciones de seguridad según necesidad

### 3. Configurar base de datos
Ejecuta las migraciones SQL proporcionadas en el dashboard SQL de Supabase.

## 📝 API Endpoints

### Autenticación
```
POST /api/auth/login      # Login de usuario
POST /api/auth/logout     # Logout de usuario
GET  /api/auth/me         # Obtener usuario actual
```

### Perfiles
```
GET    /api/profiles      # Obtener perfil del usuario
PUT    /api/profiles      # Actualizar perfil del usuario
POST   /api/profiles      # Crear perfil de usuario
DELETE /api/profiles      # Eliminar perfil del usuario
```

## 🧪 Testing

```bash
# Frontend
npm run test

# Backend
cd backend
npm run test

# E2E Testing
npm run test:e2e
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:
1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles del problema

## 🔄 Changelog

### v1.0.0
- ✅ Sistema de autenticación completo
- ✅ Gestión de perfiles de estudiante
- ✅ Dashboard responsivo
- ✅ API REST completa
- ✅ Docker support
- ✅ Documentación completa
