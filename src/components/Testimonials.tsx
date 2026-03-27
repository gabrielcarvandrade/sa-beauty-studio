"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Camila Rodrigues",
    role: "Cliente há 3 anos",
    text: "Eu não troco o SA Beauty por nada! Fiz a progressiva com a Sabrina e o resultado foi perfeito. Cabelo liso, sem volume e brilhando. Atendimento impecável do início ao fim.",
    stars: 5,
    avatar: "CR",
    color: "bg-rose/20 text-rose-muted",
  },
  {
    name: "Juliana Ferreira",
    role: "Cliente há 1 ano",
    text: "Finalmente encontrei um salão que entende o que eu quero! Fiz coloração e ficou exatamente como eu imaginava. As profissionais são super atenciosas e o ambiente é lindo.",
    stars: 5,
    avatar: "JF",
    color: "bg-nude/40 text-charcoal/60",
  },
  {
    name: "Mariana Costa",
    role: "Cliente há 2 anos",
    text: "Minha manicure de referência! As unhas sempre ficam perfeitas e duram muito. Ambiente acolhedor e preço justo. Indico para todas as minhas amigas sem hesitar.",
    stars: 5,
    avatar: "MC",
    color: "bg-rose-light text-rose-muted",
  },
  {
    name: "Aline Santos",
    role: "Nova cliente",
    text: "Fui pela primeira vez para fazer limpeza de pele e amei! A profissional explicou tudo que estava fazendo e minha pele ficou radiante. Com certeza voltarei.",
    stars: 5,
    avatar: "AS",
    color: "bg-nude/30 text-charcoal/50",
  },
  {
    name: "Patrícia Lima",
    role: "Cliente há 4 anos",
    text: "O design de sobrancelha aqui é outro nível! Moldaram exatamente para o formato do meu rosto. Parece que acordei com outro rosto — da melhor forma possível!",
    stars: 5,
    avatar: "PL",
    color: "bg-rose/15 text-rose-muted",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="text-gold fill-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate on mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="depoimentos"
      className="py-24 bg-charcoal overflow-hidden relative"
    >
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-serif text-[20rem] font-light text-white/[0.02] select-none whitespace-nowrap">
          Beleza
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-xl mx-auto mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-sans text-xs tracking-[0.35em] uppercase text-rose mb-4 block">
            O que dizem sobre nós
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">
            Depoimentos
          </h2>
          <p className="font-sans text-sm text-white/40 leading-relaxed font-light">
            A satisfação de cada cliente é nossa maior recompensa.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 hover:bg-white/8 transition-all duration-500 hover:-translate-y-1 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 150}ms`, transition: "opacity 0.7s ease, transform 0.7s ease, background 0.3s ease" }}
            >
              <Quote size={20} className="text-rose/40 mb-4" />
              <p className="font-sans text-sm text-white/70 leading-relaxed font-light mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-sans text-xs font-light ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-sans text-sm text-white font-light">
                    {t.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StarRating count={t.stars} />
                    <span className="font-sans text-xs text-white/30">{t.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 (2 cards centered) */}
        <div className="hidden md:flex justify-center gap-6 mt-6">
          {testimonials.slice(3).map((t, i) => (
            <div
              key={t.name}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 max-w-sm w-full hover:bg-white/8 transition-all duration-500 hover:-translate-y-1 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(i + 3) * 150}ms`, transition: "opacity 0.7s ease, transform 0.7s ease, background 0.3s ease" }}
            >
              <Quote size={20} className="text-rose/40 mb-4" />
              <p className="font-sans text-sm text-white/70 leading-relaxed font-light mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-sans text-xs font-light ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-sans text-sm text-white font-light">
                    {t.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StarRating count={t.stars} />
                    <span className="font-sans text-xs text-white/30">{t.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7">
            <Quote size={20} className="text-rose/40 mb-4" />
            <p className="font-sans text-sm text-white/70 leading-relaxed font-light mb-6">
              &ldquo;{testimonials[activeIndex].text}&rdquo;
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-sans text-xs font-light ${testimonials[activeIndex].color}`}
              >
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <div className="font-sans text-sm text-white font-light">
                  {testimonials[activeIndex].name}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <StarRating count={testimonials[activeIndex].stars} />
                  <span className="font-sans text-xs text-white/30">
                    {testimonials[activeIndex].role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "bg-rose w-4" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
