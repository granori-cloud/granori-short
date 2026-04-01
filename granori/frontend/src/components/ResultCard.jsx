// ============================================================
// Componente: ResultCard
// Muestra la URL corta generada con botón de copiar
// ============================================================

import { useState } from 'react'

export default function ResultCard({ result, onDismiss }) {
  const [copied, setCopied] = useState(false)

  // Copiar la URL corta al portapapeles
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.short_url)
      setCopied(true)
      // Resetear el estado de "copiado" después de 2 segundos
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback para navegadores sin API de clipboard
      const el = document.createElement('textarea')
      el.value = result.short_url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="w-full animate-fade-up">
      <div className="card border-granori-500/30 relative overflow-hidden">

        {/* Borde superior decorativo con gradiente */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-granori-500/60 to-transparent" />

        {/* Encabezado del resultado */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {/* Ícono de éxito */}
            <div className="w-7 h-7 rounded-full bg-granori-500/15 border border-granori-500/30 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-sm font-display font-medium text-granori-300">
              {result.reused ? 'URL ya existía — código reutilizado' : '¡URL acortada con éxito!'}
            </span>
          </div>
          {/* Botón para cerrar/descartar el resultado */}
          <button
            onClick={onDismiss}
            className="text-slate-500 hover:text-slate-300 transition-colors p-1"
            aria-label="Cerrar"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* URL corta — área principal */}
        <div className="bg-[#020f0e] rounded-xl border border-granori-900/40 p-4 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <a
              href={result.short_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-granori-400 hover:text-granori-300 text-lg font-medium truncate block transition-colors"
            >
              {result.short_url}
            </a>
          </div>
          {/* Botón de copiar */}
          <button
            onClick={handleCopy}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-display font-medium transition-all duration-200 ${
              copied
                ? 'bg-granori-500/20 text-granori-300 border border-granori-500/40'
                : 'bg-granori-500 hover:bg-granori-400 text-white hover:shadow-[0_0_16px_rgba(20,184,166,0.3)]'
            }`}
            aria-label="Copiar URL"
          >
            {copied ? (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M1.5 7l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Copiado
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M4.5 8.5H3A1.5 1.5 0 0 1 1.5 7V3A1.5 1.5 0 0 1 3 1.5h4A1.5 1.5 0 0 1 8.5 3v1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                Copiar
              </>
            )}
          </button>
        </div>

        {/* URL original (acortada para mostrar) */}
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <span className="font-display uppercase tracking-wider">Original:</span>
          <span className="font-mono truncate text-slate-400">{result.original_url}</span>
        </div>

        {/* Estadísticas */}
        <div className="mt-3 flex items-center gap-4 text-xs text-slate-600">
          <span>
            <span className="text-slate-500">Clics:</span>{' '}
            <span className="text-granori-400 font-mono">{result.clicks ?? 0}</span>
          </span>
          <span>
            <span className="text-slate-500">Creado:</span>{' '}
            <span className="font-mono">
              {new Date(result.created_at).toLocaleDateString('es-MX', {
                year: 'numeric', month: 'short', day: 'numeric'
              })}
            </span>
          </span>
          <span>
            <span className="text-slate-500">Código:</span>{' '}
            <span className="text-accent-400 font-mono">{result.short_code}</span>
          </span>
        </div>

      </div>
    </div>
  )
}
