const services = [
  {
    title: "Diseño UX Estratégico",
    description:
      "Interfaces pensadas para retener usuarios y maximizar cada click.",
    color: "bg-accent/20 text-accent",
    icon: (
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
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: "Desarrollo Robusto",
    description:
      "Código limpio, escalable y optimizado para una carga ultra rápida.",
    color: "bg-emerald-500/20 text-emerald-400",
    icon: (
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
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
];

export default function DuoSection() {
  return (
    <section className="py-24 bg-primary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              La ventaja del dúo dinámico
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              No somos un marketplace de freelancers. Somos un equipo integrado
              donde el diseño no es solo estética y el desarrollo no es solo
              código.
            </p>
            <div className="space-y-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div
                    className={`h-12 w-12 rounded-lg flex items-center justify-center shrink-0 ${s.color}`}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">{s.title}</h3>
                    <p className="text-slate-400 text-sm">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-linear-to-tr from-accent/20 to-purple-500/10 rounded-3xl border border-white/10 flex items-center justify-center p-8 overflow-hidden">
              <div className="w-full h-full glass rounded-xl p-4 shadow-2xl rotate-3">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-3/4 bg-white/10 rounded" />
                  <div className="h-4 w-1/2 bg-white/10 rounded" />
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-20 bg-accent/20 rounded-lg" />
                    <div className="h-20 bg-white/5 rounded-lg" />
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
