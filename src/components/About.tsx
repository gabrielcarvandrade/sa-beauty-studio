"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, Award, Users, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Clientes atendidas" },
  { icon: Award, value: "8+", label: "Anos de experiência" },
  { icon: Heart, value: "98%", label: "Satisfação garantida" },
  { icon: Clock, value: "6 dias", label: "Por semana" },
];

export default function About() {
  const [visible, setVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images side */}
          <div
            ref={sectionRef}
            className={`relative transition-all duration-1000 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`,
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>

            {/* Floating accent image */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 w-44 h-44 rounded-2xl overflow-hidden border-4 border-white shadow-xl hidden sm:block">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')`,
                }}
              />
            </div>

            {/* Decorative badge */}
            <div className="absolute -top-4 -left-4 lg:-left-8 bg-rose text-white p-4 rounded-2xl shadow-lg hidden sm:flex flex-col items-center justify-center w-20 h-20">
              <span className="font-serif text-2xl font-light">8</span>
              <span className="font-sans text-[9px] tracking-widest uppercase leading-tight text-center">
                anos de experiência
              </span>
            </div>
          </div>

          {/* Text side */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <span className="font-sans text-xs tracking-[0.35em] uppercase text-rose mb-4 block">
              Sobre o estúdio
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-6 leading-tight">
              Mais do que um salão,
              <br />
              <em className="italic">um refúgio</em>
            </h2>

            <p className="font-sans text-sm text-charcoal/60 leading-relaxed mb-5 font-light">
              O SA Beauty Studio nasceu com uma missão clara: oferecer um
              atendimento personalizado, onde cada cliente se sente única e
              especial. Aqui, beleza não é apenas técnica — é cuidado genuíno,
              atenção aos detalhes e o prazer de ver você sair do salão radiante.
            </p>
            <p className="font-sans text-sm text-charcoal/60 leading-relaxed mb-5 font-light">
              Com anos de experiência e formação contínua nas técnicas mais
              modernas, nossa equipe está sempre pronta para ouvir o que você
              deseja e entregar resultados que superam expectativas.
            </p>
            <p className="font-sans text-sm text-charcoal/60 leading-relaxed mb-10 font-light">
              Localizado no coração de São Paulo, somos o lar onde sua
              autoestima é a nossa prioridade. Cada visita é pensada para que
              você saia renovada, confiante e com vontade de voltar.
            </p>

            {/* Signature touch */}
            <div className="flex items-center gap-3 pt-6 border-t border-nude/40">
              <div className="w-10 h-10 rounded-full bg-rose/10 flex items-center justify-center">
                <Heart size={16} className="text-rose" />
              </div>
              <p className="font-serif italic text-charcoal/70 text-sm">
                "Atendimento com qualidade e carinho — sempre."
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-700 ${
            statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-warm-white"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-rose/10 flex items-center justify-center">
                    <Icon size={18} className="text-rose" />
                  </div>
                </div>
                <div className="font-serif text-3xl font-light text-charcoal mb-1">
                  {stat.value}
                </div>
                <div className="font-sans text-xs text-charcoal/50 tracking-wide">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
