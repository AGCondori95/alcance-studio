const steps = [
  {
    n: 1,
    title: "Diagnóstico",
    desc: '"Tu idea, programada para el éxito". Analizamos viabilidad y objetivos.',
  },
  {
    n: 2,
    title: "Diseño UX",
    desc: "Arquitectura de información y prototipado de alta fidelidad.",
  },
  {
    n: 3,
    title: "Desarrollo",
    desc: "Ingeniería de software con las tecnologías más poderosas.",
  },
  {
    n: 4,
    title: "Lanzamiento",
    desc: "Deploy optimizado y soporte post-lanzamiento continuo.",
  },
];

export default function ProcesoSection() {
  return (
    <section id="proceso" className="py-24 bg-primary/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-20">
          El camino al éxito
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map(({ n, title, desc }) => (
            <div key={n} className="text-center group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent group-hover:bg-accent group-hover:text-primary transition-all font-bold text-xl">
                {n}
              </div>
              <h3 className="font-bold text-xl mb-3">{title}</h3>
              <p className="text-slate-400 text-sm italic">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
