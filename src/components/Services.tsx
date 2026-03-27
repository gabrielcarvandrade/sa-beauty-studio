"use client";

import { useEffect, useRef, useState } from "react";
import { Scissors, Sparkles, Star } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário.";

const services = [
  {
    icon: Scissors,
    category: "Cabelo",
    tagline: "Corte, estilo e cor com perfeição",
    items: [
      { name: "Corte Feminino", price: "A partir de R$ 80" },
      { name: "Escova Progressiva", price: "A partir de R$ 200" },
      { name: "Coloração", price: "A partir de R$ 150" },
      { name: "Mechas e Luzes", price: "A partir de R$ 180" },
      { name: "Hidratação Capilar", price: "A partir de R$ 90" },
      { name: "Escova Modeladora", price: "A partir de R$ 60" },
    ],
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    accent: "bg-rose-light",
    iconBg: "bg-rose/10 text-rose",
  },
  {
    icon: Sparkles,
    category: "Unhas",
    tagline: "Mãos e pés sempre impecáveis",
    items: [
      { name: "Manicure Simples", price: "A partir de R$ 40" },
      { name: "Pedicure Simples", price: "A partir de R$ 50" },
      { name: "Gel ou Acrigel", price: "A partir de R$ 120" },
      { name: "Nail Art", price: "A partir de R$ 60" },
      { name: "Spa dos Pés", price: "A partir de R$ 80" },
      { name: "Manutenção de Gel", price: "A partir de R$ 80" },
    ],
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    accent: "bg-nude-light",
    iconBg: "bg-nude/30 text-charcoal",
  },
  {
    icon: Star,
    category: "Estética",
    tagline: "Cuidado completo para a sua pele",
    items: [
      { name: "Limpeza de Pele", price: "A partir de R$ 130" },
      { name: "Design de Sobrancelha", price: "A partir de R$ 40" },
      { name: "Depilação Facial", price: "A partir de R$ 30" },
      { name: "Peeling Facial", price: "A partir de R$ 150" },
      { name: "Hidratação Facial", price: "A partir de R$ 120" },
      { name: "Henna de Sobrancelha", price: "A partir de R$ 50" },
    ],
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    accent: "bg-warm-white",
    iconBg: "bg-gold/10 text-gold",
  },
];

function ServiceCard({
  service,
  delay,
}: {
  service: (typeof services)[0];
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transition: "opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease" }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${service.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-4 left-5">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans tracking-widest uppercase ${service.iconBg} backdrop-blur-sm`}
          >
            <Icon size={12} />
            {service.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-2xl font-light text-charcoal mb-1">
          {service.category}
        </h3>
        <p className="font-sans text-xs text-charcoal/50 tracking-wide mb-5">
          {service.tagline}
        </p>

        <ul className="space-y-3">
          {service.items.map((item, i) => (
            <li
              key={i}
              className="flex items-center justify-between py-2 border-b border-nude/30 last:border-0"
            >
              <span className="font-sans text-sm text-charcoal/80 font-light">
                {item.name}
              </span>
              <span className="font-sans text-xs text-rose font-light whitespace-nowrap ml-2">
                {item.price}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 border border-rose/40 text-rose font-sans text-xs tracking-widest uppercase rounded-full hover:bg-rose hover:text-white transition-all duration-300"
        >
          Agendar {service.category}
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTitleVisible(true);
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicos" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center max-w-xl mx-auto mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-sans text-xs tracking-[0.35em] uppercase text-rose mb-4 block">
            O que oferecemos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
            Nossos Serviços
          </h2>
          <p className="font-sans text-sm text-charcoal/50 leading-relaxed font-light">
            Do cabelo às unhas, cuidamos de cada detalhe com atenção e carinho.
            Porque você merece se sentir especial em cada visita.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.category} service={service} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
