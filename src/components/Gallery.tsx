"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Coloração",
    span: "col-span-1 row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Escova",
    span: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Unhas",
    span: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Estética",
    span: "col-span-2 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1617896848219-7d2af3e69c46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Mechas",
    span: "col-span-1 row-span-1",
  },
  {
    url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    label: "Corte",
    span: "col-span-1 row-span-1",
  },
];

function GalleryItem({
  image,
  index,
  visible,
}: {
  image: (typeof galleryImages)[0];
  index: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`${image.span} relative overflow-hidden rounded-xl group cursor-pointer`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.95)",
        transition: `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="w-full h-full min-h-[180px] bg-cover bg-center transition-transform duration-700"
        style={{
          backgroundImage: `url('${image.url}')`,
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
      />
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-charcoal/50 flex items-center justify-center transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="text-center">
          <ExternalLink size={20} className="text-white mx-auto mb-2" />
          <span className="font-sans text-xs text-white tracking-widest uppercase">
            {image.label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [visible, setVisible] = useState(false);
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

  return (
    <section id="galeria" className="py-24 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-xl mx-auto mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-sans text-xs tracking-[0.35em] uppercase text-rose mb-4 block">
            Nossos trabalhos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
            Galeria
          </h2>
          <p className="font-sans text-sm text-charcoal/50 leading-relaxed font-light">
            Cada transformação conta uma história. Veja alguns dos resultados
            que nossos clientes adoraram.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 gap-4 h-[600px] md:h-[700px]">
          {galleryImages.map((img, i) => (
            <GalleryItem key={i} image={img} index={i} visible={visible} />
          ))}
        </div>

        {/* Instagram CTA */}
        <div
          className={`mt-10 text-center transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="https://www.instagram.com/sa.beautystudiosp/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-charcoal/20 text-charcoal/70 font-sans text-xs tracking-widest uppercase rounded-full hover:bg-charcoal hover:text-white hover:border-charcoal transition-all duration-300"
          >
            <InstagramIcon size={14} />
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
