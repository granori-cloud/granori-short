// ============================================================
// Componente: ShortenForm
// Formulario principal para acortar URLs
// ============================================================

import { useState } from 'react'

// URL base de la API — usa proxy de Vite en dev, variable de entorno en prod
const API_BASE = import.meta.env.VITE_API_URL || ''

export default function ShortenForm({ onResult }) {
  const [url, setUrl]         = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  // Validación rápida en el cliente antes de llamar la API
  function isValidUrl(value) {
    try {
      const u = new URL(value.trim())
      return ['http:', 'https:'].includes(u.protocol)
    } catch {
      return false
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    // Validar en el cliente primero
    if (!url.trim()) {
      setError('Por favor ingresa una URL.')
      return
    }
    if (!isValidUrl(url)) {
      setError('La URL no es válida. Asegúrate de incluir http:// o https://')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/api/urls`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ original_url: url.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        // El backend devolvió un error con mensaje descriptivo
        throw new Error(data.error || 'Error al acortar la URL.')
      }

      // Pasar el resultado al componente padre (App)
      onResult(data)
      setUrl('')  // Limpiar el input tras el éxito

    } catch (err) {
      if (err.name === 'TypeError') {
        // Error de red / backend no disponible
        setError('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.')
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="card">
        <label htmlFor="url-input" className="block text-sm font-display font-medium text-granori-300 mb-3">
          Pega tu URL larga aquí
        </label>

        {/* Input de URL */}
        <div className="relative">
          {/* Ícono de link */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6.5 9.5a3.536 3.536 0 0 0 5 0l2-2a3.536 3.536 0 0 0-5-5L7.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              <path d="M9.5 6.5a3.536 3.536 0 0 0-5 0l-2 2a3.536 3.536 0 0 0 5 5l1-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            id="url-input"
            type="url"
            value={url}
            onChange={e => { setUrl(e.target.value); setError(null) }}
            placeholder="https://www.ejemplo.com/una-url-muy-larga-que-quieres-acortar"
            className="input-url pl-10"
            disabled={loading}
            autoComplete="off"
            spellCheck={false}
          />
          {/* Botón para limpiar el input */}
          {url && (
            <button
              type="button"
              onClick={() => { setUrl(''); setError(null) }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="Limpiar"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          )}
        </div>

        {/* Mensaje de error */}
        {error && (
          <div className="mt-3 flex items-start gap-2 text-sm text-red-400 animate-fade-up">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 shrink-0">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M7 4.5V7.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            {error}
          </div>
        )}

        {/* Botón de acción */}
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              {/* Spinner de carga */}
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25"/>
                <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Acortando...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Acortar URL
            </>
          )}
        </button>
      </div>
    </form>
  )
}
