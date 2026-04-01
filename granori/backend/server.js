// ============================================================
// Servidor principal — Granori Short URL API
// ============================================================

require('dotenv').config();

const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const rateLimit = require('express-rate-limit');
const path    = require('path');

const urlRoutes           = require('./routes/urls');
const { redirectToOriginal } = require('./controllers/urlController');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middlewares de seguridad ──────────────────────────────────
app.use(helmet());

// CORS: permite peticiones desde el frontend en desarrollo y producción
app.use(cors({
  origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'https://granori.link'],
  methods: ['GET', 'POST'],
}));

// Parsear JSON en el cuerpo de las peticiones
app.use(express.json());

// Rate limiting: máximo 30 peticiones por minuto por IP al endpoint de creación
const createLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 30,
  message: { error: 'Demasiadas peticiones. Intenta de nuevo en un minuto.' },
});

// ── Rutas de la API ───────────────────────────────────────────
app.use('/api/urls', createLimiter, urlRoutes);

// ── Ruta de redirección: /:short_code ─────────────────────────
// IMPORTANTE: esta ruta debe ir DESPUÉS de las rutas de la API
app.get('/:short_code', redirectToOriginal);

// ── Ruta de salud (health check) ──────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Granori Short API', timestamp: new Date().toISOString() });
});

// ── Manejo de errores global ──────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Error global]', err.stack);
  res.status(500).json({ error: 'Error inesperado en el servidor.' });
});

// ── Iniciar servidor ──────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Granori Short API corriendo en http://localhost:${PORT}`);
  console.log(`   Base URL configurada: ${process.env.BASE_URL || 'https://granori.link'}`);
});

module.exports = app;
