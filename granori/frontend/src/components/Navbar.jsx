// ============================================================
// Componente: Navbar
// Barra de navegación superior con logo y links
// ============================================================

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-granori-900/30 backdrop-blur-md bg-[#020f0e]/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo / Nombre de la app */}
        <a href="/" className="flex items-center gap-2.5 group">
          {/* Ícono SVG de la marca */}
          <div className="w-8 h-8 rounded-lg bg-granori-500/10 border border-granori-500/30 flex items-center justify-center group-hover:bg-granori-500/20 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 8C2 4.686 4.686 2 8 2s6 2.686 6 6-2.686 6-6 6" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M8 5.5L10.5 8 8 10.5M10.5 8H5.5" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-display font-700 text-white text-lg tracking-tight">
            Granori<span className="text-granori-400">Short</span>
          </span>
        </a>

        {/* Links de navegación */}
        <div className="flex items-center gap-1">
          <a
            href="#about"
            className="px-3 py-1.5 text-sm text-slate-400 hover:text-granori-300 font-body transition-colors rounded-lg hover:bg-granori-500/5"
          >
            Acerca de
          </a>
          <a
            href="#terms"
            className="px-3 py-1.5 text-sm text-slate-400 hover:text-granori-300 font-body transition-colors rounded-lg hover:bg-granori-500/5"
          >
            Términos
          </a>
          {/* Badge de estado */}
          <div className="ml-2 flex items-center gap-1.5 px-2.5 py-1 bg-granori-950 border border-granori-900/50 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-granori-400 animate-pulse-slow"></span>
            <span className="text-xs text-granori-400 font-mono">online</span>
          </div>
        </div>

      </div>
    </nav>
  )
}
