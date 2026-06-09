export default function HeroSection() {
  return (
    <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest">
          Equipo de Producto Digital
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight">
          Software que <span className="text-accent">escala</span>,<br />
          Diseño que convierte.
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10">
          En Alcance Digital Studio, fusionamos la experiencia de usuario de
          clase mundial con arquitectura de software robusta para llevar tu idea
          al éxito.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contacto"
            className="bg-accent text-primary px-10 py-4 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all"
          >
            Agendar Consultoría Gratuita
          </a>
          <a
            href="#portfolio"
            className="px-10 py-4 rounded-xl font-bold text-lg border border-white/10 hover:border-white/30 transition-all text-white"
          >
            Ver nuestro trabajo
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <p className="text-center text-slate-500 text-sm font-medium uppercase tracking-[0.2em] mb-10">
          Confiado por líderes en sectores de
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
          {[
            "Sector Jurídico",
            "Inmobiliarias",
            "Gestión Empresarial",
            "Fintech",
          ].map((s) => (
            <span key={s} className="text-2xl font-bold italic text-slate-400">
              {s}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
