// ============================================================
// Controlador de URLs — lógica de negocio
// ============================================================

const db = require('../db/database');
const { generateUniqueCode } = require('../utils/generateCode');

const BASE_URL = process.env.BASE_URL || 'https://granori.link';

// Sentencias preparadas para mejor rendimiento
const findByOriginalUrl = db.prepare('SELECT * FROM urls WHERE original_url = ?');
const findByShortCode   = db.prepare('SELECT * FROM urls WHERE short_code = ?');
const insertUrl         = db.prepare(
  'INSERT INTO urls (original_url, short_code) VALUES (?, ?) RETURNING *'
);
const incrementClicks   = db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?');
const getAllUrls         = db.prepare('SELECT * FROM urls ORDER BY created_at DESC LIMIT 100');

/**
 * POST /api/urls
 * Crea una nueva URL corta o devuelve la existente
 */
async function createShortUrl(req, res) {
  try {
    const { original_url } = req.body;

    // Validar que se envió una URL
    if (!original_url || typeof original_url !== 'string') {
      return res.status(400).json({ error: 'El campo original_url es requerido.' });
    }

    // Validar formato de URL
    let parsedUrl;
    try {
      parsedUrl = new URL(original_url.trim());
    } catch {
      return res.status(400).json({ error: 'La URL proporcionada no es válida. Incluye http:// o https://' });
    }

    // Solo permitir HTTP y HTTPS
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return res.status(400).json({ error: 'Solo se permiten URLs con protocolo http o https.' });
    }

    const cleanUrl = parsedUrl.toString();

    // Verificar si la URL ya existe — reutilizar el mismo short_code
    const existing = findByOriginalUrl.get(cleanUrl);
    if (existing) {
      return res.status(200).json({
        id:           existing.id,
        original_url: existing.original_url,
        short_code:   existing.short_code,
        short_url:    `${BASE_URL}/${existing.short_code}`,
        clicks:       existing.clicks,
        created_at:   existing.created_at,
        reused:       true,  // Indica que se reutilizó un código existente
      });
    }

    // Generar código único e insertar en la BD
    const short_code = generateUniqueCode();
    const row = insertUrl.get(cleanUrl, short_code);

    return res.status(201).json({
      id:           row.id,
      original_url: row.original_url,
      short_code:   row.short_code,
      short_url:    `${BASE_URL}/${row.short_code}`,
      clicks:       row.clicks,
      created_at:   row.created_at,
      reused:       false,
    });

  } catch (err) {
    console.error('[createShortUrl] Error:', err.message);
    return res.status(500).json({ error: 'Error interno del servidor.' });
  }
}

/**
 * GET /:short_code
 * Redirige al navegador hacia la URL original (301 permanente)
 */
async function redirectToOriginal(req, res) {
  try {
    const { short_code } = req.params;
    const row = findByShortCode.get(short_code);

    if (!row) {
      return res.status(404).json({ error: `El código '${short_code}' no existe.` });
    }

    // Incrementar el contador de clics de forma asíncrona
    incrementClicks.run(short_code);

    // Redireccionamiento 301 permanente hacia la URL original
    return res.redirect(301, row.original_url);

  } catch (err) {
    console.error('[redirectToOriginal] Error:', err.message);
    return res.status(500).json({ error: 'Error interno del servidor.' });
  }
}

/**
 * GET /api/urls
 * Lista las últimas 100 URLs creadas (útil para debug/admin)
 */
async function listUrls(req, res) {
  try {
    const rows = getAllUrls.all();
    const data = rows.map(row => ({
      ...row,
      short_url: `${BASE_URL}/${row.short_code}`,
    }));
    return res.status(200).json({ urls: data, total: data.length });
  } catch (err) {
    console.error('[listUrls] Error:', err.message);
    return res.status(500).json({ error: 'Error interno del servidor.' });
  }
}

module.exports = { createShortUrl, redirectToOriginal, listUrls };
