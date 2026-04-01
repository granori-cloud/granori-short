# 🔗 Granori Short — Acortador de URLs

Aplicación web para acortar URLs. Stack: **React + Vite + Tailwind CSS** (frontend) y **Node.js + Express + SQLite** (backend).

---

## 📁 Estructura del proyecto

```
granori/
├── backend/
│   ├── controllers/urlController.js   # Lógica de negocio
│   ├── db/
│   │   ├── database.js                # Conexión a SQLite
│   │   └── schema.sql                 # Esquema de la tabla urls
│   ├── routes/urls.js                 # Rutas de la API
│   ├── utils/generateCode.js          # Generador de códigos únicos
│   ├── server.js                      # Servidor Express principal
│   ├── .env.example                   # Variables de entorno (ejemplo)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Barra de navegación
│   │   │   ├── ShortenForm.jsx        # Formulario principal
│   │   │   └── ResultCard.jsx         # Resultado con botón Copiar
│   │   ├── App.jsx                    # Componente raíz
│   │   ├── main.jsx                   # Entry point de React
│   │   └── index.css                  # Estilos globales (Tailwind)
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
│
├── render.yaml                        # Despliegue en Render
├── vercel.json                        # Despliegue en Vercel
└── README.md
```

---

## 🚀 Instalación y ejecución local

### Requisitos previos
- Node.js >= 18.0.0
- npm >= 9.0.0

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/granori-short.git
cd granori-short
```

### 2. Configurar y arrancar el **Backend**

```bash
cd backend

# Instalar dependencias
npm install

# Copiar variables de entorno y ajustar si es necesario
cp .env.example .env

# Arrancar en modo desarrollo (con auto-reload)
npm run dev

# O en modo producción
npm start
```

El backend quedará disponible en `http://localhost:3001`

### 3. Configurar y arrancar el **Frontend**

En otra terminal:

```bash
cd frontend

# Instalar dependencias
npm install

# Copiar variables de entorno (en dev no es necesario cambiarlas)
cp .env.example .env.local

# Arrancar el servidor de desarrollo
npm run dev
```

El frontend quedará disponible en `http://localhost:5173`

> **Nota:** En desarrollo, Vite hace proxy automático de `/api` hacia `localhost:3001`,
> por lo que no hay problemas de CORS.

---

## 🌐 Endpoints de la API

### `POST /api/urls`
Crea una URL corta (o reutiliza si ya existe).

**Body (JSON):**
```json
{
  "original_url": "https://www.ejemplo.com/una-url-muy-larga"
}
```

**Respuesta exitosa (201 Created):**
```json
{
  "id": 1,
  "original_url": "https://www.ejemplo.com/una-url-muy-larga",
  "short_code": "abc123",
  "short_url": "https://granori.link/abc123",
  "clicks": 0,
  "created_at": "2024-01-15T10:30:00.000Z",
  "reused": false
}
```

**Errores posibles:**
| Código | Descripción |
|--------|-------------|
| 400    | URL inválida o faltante |
| 429    | Rate limit excedido (máx. 30 req/min) |
| 500    | Error interno del servidor |

---

### `GET /:short_code`
Redirige al navegador hacia la URL original con un **HTTP 301**.

```
GET /abc123
→ 301 Redirect → https://www.ejemplo.com/una-url-muy-larga
```

---

### `GET /api/urls`
Lista las últimas 100 URLs creadas (útil para administración).

---

### `GET /api/health`
Health check del servidor.

---

## ☁️ Despliegue en producción

### Opción A: Backend en Render + Frontend en Vercel (recomendado)

#### Backend en Render.com
1. Crear cuenta en [render.com](https://render.com)
2. "New Web Service" → conectar tu repositorio de GitHub
3. Configurar:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. En "Environment Variables", agregar:
   - `BASE_URL` = `https://granori.link` (tu dominio real)
   - `FRONTEND_URL` = `https://granori.link`
   - `NODE_ENV` = `production`
5. En "Disks", crear un disco persistente en `/var/data` para SQLite
6. El archivo `render.yaml` ya tiene toda esta configuración lista.

#### Frontend en Vercel
1. Crear cuenta en [vercel.com](https://vercel.com)
2. "New Project" → importar tu repositorio
3. Configurar:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
4. En "Environment Variables":
   - `VITE_API_URL` = URL de tu backend en Render
5. Desplegar.

---

### Opción B: Todo en un solo servidor VPS (Ubuntu/Debian)

```bash
# Instalar Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2 para gestión de procesos
sudo npm install -g pm2

# Clonar proyecto
git clone https://github.com/tu-usuario/granori-short.git
cd granori-short

# Instalar dependencias del backend
cd backend && npm install
cp .env.example .env
# Editar .env con tus valores reales
nano .env

# Arrancar el backend con PM2
pm2 start server.js --name granori-api
pm2 save
pm2 startup

# Build del frontend
cd ../frontend
npm install
VITE_API_URL=https://api.granori.link npm run build

# El build queda en frontend/dist/ — servir con nginx
```

**Nginx config mínima:**
```nginx
server {
    listen 80;
    server_name granori.link www.granori.link;

    # Servir el frontend estático
    root /var/www/granori/frontend/dist;
    index index.html;

    # SPA: todas las rutas apuntan al index
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy hacia el backend para las URLs cortas y la API
    location ~ ^/([a-zA-Z0-9]{6})$ {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
    }
}
```

---

## 🗄️ Esquema de base de datos

```sql
CREATE TABLE urls (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  original_url TEXT    NOT NULL,
  short_code   TEXT    NOT NULL UNIQUE,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  clicks       INTEGER  DEFAULT 0
);
```

**Migración a PostgreSQL:** Cambia `better-sqlite3` por `pg` y ajusta:
- `AUTOINCREMENT` → `SERIAL`
- `DATETIME` → `TIMESTAMPTZ`
- Queries síncronas → `async/await` con `pool.query()`

---

## 🔒 Características de seguridad

- **Helmet.js** — headers HTTP seguros
- **Rate limiting** — máx. 30 peticiones/min por IP
- **Validación de URL** — solo HTTP y HTTPS
- **CORS** — restringido a dominios autorizados
- **Sanitización** — la URL se normaliza antes de guardar

---

## 📝 Licencia

MIT — libre de usar, modificar y distribuir.
