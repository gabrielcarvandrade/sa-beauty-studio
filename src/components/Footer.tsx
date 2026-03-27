import Link from "next/link";
import { MessageCircle, MapPin, Clock, Phone } from "lucide-react";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário.";

const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#galeria", label: "Galeria" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="bg-charcoal text-white">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-5">
              <span className="font-serif text-3xl font-light tracking-widest text-white">
                SA
              </span>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase font-light text-rose">
                Beauty Studio
              </span>
            </Link>
            <p className="font-sans text-sm text-white/40 leading-relaxed font-light">
              Realce sua beleza com quem entende de cuidado e estilo.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/sa.beautystudiosp/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-rose hover:border-rose transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-[#25D366] hover:border-[#25D366] transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-white/50 mb-5">
              Navegação
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white/40 hover:text-rose transition-colors duration-300 font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-white/50 mb-5">
              Serviços
            </h4>
            <ul className="space-y-3">
              {[
                "Corte & Escova",
                "Coloração",
                "Manicure & Pedicure",
                "Limpeza de Pele",
                "Design de Sobrancelha",
                "Nail Art",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    className="font-sans text-sm text-white/40 hover:text-rose transition-colors duration-300 font-light"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-white/50 mb-5">
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-rose mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-white/40 font-light leading-relaxed">
                  São Paulo – SP
                  <br />
                  Agende e receba o endereço completo
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-rose flex-shrink-0" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-white/40 hover:text-rose transition-colors font-light"
                >
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-rose mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-white/40 font-light leading-relaxed">
                  Seg – Sex: 9h às 19h
                  <br />
                  Sáb: 9h às 17h
                </span>
              </li>
              <li className="flex items-center gap-3">
                <InstagramIcon size={14} />
                <a
                  href="https://www.instagram.com/sa.beautystudiosp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-white/40 hover:text-rose transition-colors font-light"
                >
                  @sa.beautystudiosp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/25 font-light">
            © {year} SA Beauty Studio. Todos os direitos reservados.
          </p>
          <p className="font-sans text-xs text-white/20 font-light">
            Feito com carinho em São Paulo
          </p>
        </div>
      </div>
    </footer>
  );
}
