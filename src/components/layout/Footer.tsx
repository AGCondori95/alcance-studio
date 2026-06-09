export default function Footer() {
  return (
    <footer id="contacto" className="py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-10 tracking-tight">
            ¿Listos para <span className="text-accent">escalar</span>?
          </h2>
          <a
            href="https://calendly.com/alcance-studio"
            className="inline-flex items-center gap-3 bg-white text-primary px-12 py-5 rounded-2xl font-black text-xl hover:bg-accent transition-all shadow-xl shadow-accent/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Reservar llamada estratégica
          </a>
          <p className="mt-6 text-slate-500 font-medium italic">
            Disponibilidad limitada.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-slate-500 text-sm">
          <div>
            <div className="text-xl font-bold text-white mb-2 uppercase">
              Alcance Digital Studio
            </div>
            <p>© 2026 Todos los derechos reservados.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent">
              LinkedIn
            </a>
            <a href="#" className="hover:text-accent">
              Twitter
            </a>
            <a href="#" className="hover:text-accent">
              Instagram
            </a>
          </div>
          <div className="text-right hidden md:block">
            <p>Ubicación: Global / Remoto</p>
            <p>contacto@alcance.digital</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
