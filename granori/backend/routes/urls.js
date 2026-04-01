// ============================================================
// Rutas de la API para manejo de URLs
// ============================================================

const express = require('express');
const router = express.Router();
const { createShortUrl, listUrls } = require('../controllers/urlController');

// POST /api/urls — Crea una nueva URL corta
router.post('/', createShortUrl);

// GET /api/urls — Lista todas las URLs (solo para desarrollo/admin)
router.get('/', listUrls);

module.exports = router;
