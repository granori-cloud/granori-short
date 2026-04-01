-- ============================================================
-- Esquema de base de datos para Granori Short
-- Compatible con SQLite y PostgreSQL
-- ============================================================

CREATE TABLE IF NOT EXISTS urls (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,  -- En PostgreSQL: SERIAL PRIMARY KEY
  original_url TEXT NOT NULL,                     -- URL original completa
  short_code   TEXT NOT NULL UNIQUE,              -- Código corto único (6 caracteres)
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación
  clicks       INTEGER DEFAULT 0                  -- Contador de visitas
);

-- Índice para búsqueda rápida por short_code
CREATE INDEX IF NOT EXISTS idx_short_code ON urls(short_code);

-- Índice para evitar duplicados por URL original
CREATE INDEX IF NOT EXISTS idx_original_url ON urls(original_url);
