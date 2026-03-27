"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário.";

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-rose/60 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.1s" }}
        >
          <span className="inline-block font-sans text-xs tracking-[0.35em] uppercase text-nude/90 mb-6 px-4 py-1.5 border border-nude/30 rounded-full">
            Salão de Beleza · São Paulo
          </span>
        </div>

        {/* Main headline */}
        <h1
          className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-6 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.25s" }}
        >
          Realce sua beleza
          <br />
          <em className="italic text-nude">com quem entende</em>
          <br />
          de cuidado e estilo
        </h1>

        {/* Subheadline */}
        <p
          className={`font-sans text-base md:text-lg font-light text-white/75 tracking-wide max-w-xl mx-auto mb-10 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.4s" }}
        >
          Atendimento profissional em cabelo, unhas e estética.
          <br className="hidden md:block" />
          Seu momento de cuidado começa aqui.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.55s" }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 bg-rose text-white font-sans text-sm tracking-[0.2em] uppercase font-light rounded-full hover:bg-rose-muted transition-all duration-300 hover:shadow-[0_8px_30px_rgba(212,160,160,0.4)] hover:-translate-y-0.5"
          >
            Agendar pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="px-10 py-4 border border-white/40 text-white font-sans text-sm tracking-[0.2em] uppercase font-light rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Nossos Serviços
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "1s" }}
      >
        <a
          href="#servicos"
          className="flex flex-col items-center gap-1 text-white/50 hover:text-white/80 transition-colors"
        >
          <span className="font-sans text-xs tracking-[0.25em] uppercase">
            Explore
          </span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-nude/20 hidden lg:block" />
      <div className="absolute bottom-24 right-8 w-16 h-16 border-r border-b border-nude/20 hidden lg:block" />
    </section>
  );
}
