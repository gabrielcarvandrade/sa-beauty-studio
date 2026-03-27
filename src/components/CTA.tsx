"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário.";

export default function CTA() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/80 via-charcoal/70 to-rose/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-transparent to-white/20 z-10" />
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-t from-transparent to-white/20 z-10" />

      <div
        ref={ref}
        className={`relative z-10 max-w-3xl mx-auto px-6 text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <span className="font-sans text-xs tracking-[0.35em] uppercase text-nude/80 mb-6 block">
          Seu momento chegou
        </span>

        <h2 className="font-serif text-4xl md:text-6xl font-light text-white leading-tight mb-6">
          Agende seu horário agora
          <br />
          <em className="italic text-nude">e cuide de você</em>
        </h2>

        <p className="font-sans text-sm text-white/60 leading-relaxed font-light max-w-lg mx-auto mb-10">
          Não espere para se sentir bem. Nossa agenda está aberta para você.
          Agende com facilidade pelo WhatsApp e garanta seu horário.
        </p>

        {/* WhatsApp button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-10 py-5 bg-[#25D366] text-white font-sans text-sm tracking-[0.2em] uppercase font-light rounded-full hover:bg-[#20bc5a] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(37,211,102,0.35)] hover:-translate-y-1"
        >
          <MessageCircle size={18} className="group-hover:scale-110 transition-transform duration-300" />
          Agendar pelo WhatsApp
        </a>

        <p className="mt-6 font-sans text-xs text-white/30 tracking-wide">
          Respondemos em até 30 minutos · Segunda a Sábado
        </p>
      </div>
    </section>
  );
}
