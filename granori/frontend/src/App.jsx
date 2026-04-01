// ============================================================
// Componente raíz: App
// Orquesta el layout principal y el estado global de la app
// ============================================================

import { useState } from 'react'
import Navbar from './components/Navbar'
import ShortenForm from './components/ShortenForm'
import ResultCard from './components/ResultCard'

export default function App() {
  // Estado del resultado de la última URL acortada
  const [result, setResult] = useState(null)

  // Historial de URLs acortadas en la sesión actual
  const [history, setHistory] = useState([])

  // Callback que recibe el resultado desde ShortenForm
  function handleResult(data) {
    setResult(data)
    // Agregar al historial de sesión (sin duplicados por short_code)
    setHistory(prev => {
      const exists = prev.find(item => item.short_code === data.short_code)
      if (exists) return prev
      return [data, ...prev].slice(0, 5) // Máximo 5 en el historial
    })
  }

  return (
    <div className="min-h-screen bg-[#020f0e] bg-glow">
      <Navbar />

      {/* Contenido principal */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-28 pb-20">

        {/* Hero — encabezado de la página */}
        <section className="text-center mb-12">
          {/* Badge superior */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-granori-950 border border-granori-900/60 mb-6">
            <span className="text-xs font-mono text-granori-400 tracking-wider uppercase">
              granori.link
            </span>
            <span className="w-px h-3 bg-granori-800" />
            <span className="text-xs text-slate-500 font-body">Acortador de URLs</span>
          </div>

          {/* Título principal */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight mb-4">
            URLs más{' '}
            <span className="text-gradient">cortas</span>
            ,<br />
            links más{' '}
            <span className="text-gradient">poderosos</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-slate-400 font-body text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Transforma cualquier URL larga en un enlace limpio y fácil de compartir.
            Rápido, gratuito y sin registro.
          </p>
        </section>

        {/* Formulario de acortamiento */}
        <ShortenForm onResult={handleResult} />

        {/* Resultado de la última URL acortada */}
        {result && (
          <div className="mt-4">
            <ResultCard
              result={result}
              onDismiss={() => setResult(null)}
            />
          </div>
        )}

        {/* Historial de sesión */}
        {history.length > 1 && (
          <section className="mt-10">
            <h2 className="text-xs font-display font-semibold text-slate-500 uppercase tracking-widest mb-3">
              Esta sesión
            </h2>
            <div className="space-y-2">
              {history.map(item => (
                <div
                  key={item.short_code}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0a1f1c]/60 border border-granori-900/30 group hover:border-granori-900/60 transition-colors"
                >
                  {/* Código corto */}
                  <span className="font-mono text-xs text-accent-400 shrink-0 w-16">
                    {item.short_code}
                  </span>
                  {/* URL corta clickeable */}
                  <a
                    href={item.short_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-granori-400 hover:text-granori-300 truncate flex-1 transition-colors"
                  >
                    {item.short_url}
                  </a>
                  {/* Botón copiar inline */}
                  <button
                    onClick={() => navigator.clipboard.writeText(item.short_url)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-granori-400 p-1"
                    aria-label="Copiar"
                  >
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M4.5 8.5H3A1.5 1.5 0 0 1 1.5 7V3A1.5 1.5 0 0 1 3 1.5h4A1.5 1.5 0 0 1 8.5 3v1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Sección de características */}
        <section id="about" className="mt-16 grid grid-cols-3 gap-4">
          {[
            {
              icon: (
                <path d="M13 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1ZM8 5v6M5 8h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              ),
              label: 'Sin registro',
              desc: 'Acorta al instante sin crear cuenta',
            },
            {
              icon: (
                <path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2Zm0 0v2m0 8v2M2 8h2m8 0h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              ),
              label: 'Reutilizable',
              desc: 'Misma URL = mismo código siempre',
            },
            {
              icon: (
                <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              ),
              label: 'Redirección 301',
              desc: 'Compatible con SEO y analytics',
            },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center text-center p-4 rounded-xl bg-[#0a1f1c]/40 border border-granori-900/20">
              <div className="w-9 h-9 rounded-lg bg-granori-500/10 border border-granori-500/20 flex items-center justify-center mb-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">{icon}</svg>
              </div>
              <span className="font-display font-semibold text-sm text-white mb-1">{label}</span>
              <span className="text-xs text-slate-500 font-body leading-relaxed">{desc}</span>
            </div>
          ))}
        </section>

        {/* Sección de términos */}
        <section id="terms" className="mt-12 text-center text-xs text-slate-600 font-body space-y-1">
          <p>© {new Date().getFullYear()} Granori Short · Todos los derechos reservados</p>
          <p>
            Al usar este servicio aceptas no acortar URLs con contenido ilegal, spam o malware.
          </p>
        </section>
      </main>
    </div>
  )
}
