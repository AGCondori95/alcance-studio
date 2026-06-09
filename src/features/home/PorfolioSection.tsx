export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nuestro Portfolio</h2>
          <p className="text-slate-400">
            Productos reales, resultados tangibles.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="glass p-8 rounded-3xl border border-white/10 overflow-hidden relative group">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl font-bold mb-4 text-white">
                  Kanban Flow Enterprise
                </h3>
                <p className="text-slate-400 mb-6">
                  Sistema de gestión de proyectos personalizado para una firma
                  jurídica líder. Redujo los tiempos de entrega en un 35%.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {["React", "TypeScript", "UX Design"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="bg-white text-primary px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-accent transition-colors">
                  Ver Caso de Estudio
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </button>
              </div>
              <div className="order-1 md:order-2 bg-primary p-4 rounded-2xl border border-white/5">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs text-slate-500 mb-2">
                    <span>Workspace</span>
                    <span>Marzo 2024</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-24 bg-white/5 rounded-lg border border-white/5 flex flex-col justify-end p-2">
                      <div className="h-1.5 w-1/2 bg-accent/50 rounded-full mb-1" />
                      <div className="h-1.5 w-3/4 bg-white/10 rounded-full" />
                    </div>
                    <div className="h-24 bg-accent/5 rounded-lg border border-accent/20 flex flex-col justify-end p-2">
                      <div className="h-1.5 w-1/2 bg-accent rounded-full mb-1" />
                      <div className="h-1.5 w-3/4 bg-accent/30 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
