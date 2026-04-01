// ============================================================
// Utilidad para generar códigos cortos únicos
// ============================================================

const db = require('../db/database');

const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const CODE_LENGTH = 6;

/**
 * Genera un string aleatorio de longitud CODE_LENGTH
 * usando caracteres alfanuméricos (a-z, A-Z, 0-9)
 */
function randomCode() {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return code;
}

/**
 * Genera un short_code único verificando que no exista en la BD.
 * Reintenta hasta MAX_ATTEMPTS veces antes de lanzar error.
 */
function generateUniqueCode(maxAttempts = 10) {
  const findStmt = db.prepare('SELECT id FROM urls WHERE short_code = ?');

  for (let i = 0; i < maxAttempts; i++) {
    const code = randomCode();
    const existing = findStmt.get(code);
    if (!existing) return code;
  }

  throw new Error('No se pudo generar un código único. Intenta de nuevo.');
}

module.exports = { generateUniqueCode };
