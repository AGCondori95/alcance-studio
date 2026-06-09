import { useState } from "react";

const faqs = [
  {
    q: "¿Cuánto tardan en desarrollar una landing o MVP?",
    a: "Una landing page profesional suele estar lista en 10-15 días. Un MVP de software depende de la complejidad, pero nuestro promedio es de 6 a 8 semanas. Priorizamos la calidad sobre las prisas.",
  },
  {
    q: "¿Cómo se gestionan los pagos?",
    a: "Trabajamos con un modelo de 50% al inicio y 50% contra entrega. Aceptamos transferencias bancarias, Mercado Pago y criptomonedas para clientes internacionales.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "No te dejamos solo. Incluimos 30 días de soporte técnico gratuito para errores y ofrecemos planes de mantenimiento mensual para escalar nuevas funcionalidades.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Preguntas frecuentes
        </h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className="glass p-6 rounded-2xl cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="font-bold text-lg flex justify-between items-center">
                {q}
                <span
                  className={`text-accent transition-transform ${open === i ? "rotate-180" : ""}`}
                >
                  ↓
                </span>
              </div>
              {open === i && (
                <p className="mt-4 text-slate-400 leading-relaxed">{a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
