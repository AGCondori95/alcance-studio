export default function Nav() {
  return (
    <nav className="fixed w-full z-50 top-0 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-extrabold tracking-tighter text-white">
          ALCANCE<span className="text-accent">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#proceso" className="hover:text-accent transition-colors">
            Proceso
          </a>
          <a href="#portfolio" className="hover:text-accent transition-colors">
            Portfolio
          </a>
          <a href="#faq" className="hover:text-accent transition-colors">
            Preguntas
          </a>
        </div>
        <a
          href="https://wa.me/tu-numero"
          className="bg-accent text-primary px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform"
        >
          Contactar ahora
        </a>
      </div>
    </nav>
  );
}
