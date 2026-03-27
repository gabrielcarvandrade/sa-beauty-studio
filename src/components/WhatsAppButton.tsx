"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário.";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show tooltip after 3 seconds
  useEffect(() => {
    if (!dismissed) {
      const timer = setTimeout(() => setTooltipOpen(true), 3500);
      return () => clearTimeout(timer);
    }
  }, [dismissed]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Tooltip/bubble */}
      {tooltipOpen && !dismissed && (
        <div className="relative bg-white rounded-2xl rounded-br-sm shadow-xl px-4 py-3 max-w-[220px] animate-fade-in">
          <button
            onClick={() => {
              setTooltipOpen(false);
              setDismissed(true);
            }}
            className="absolute -top-2 -right-2 w-5 h-5 bg-charcoal/60 rounded-full flex items-center justify-center hover:bg-charcoal transition-colors"
            aria-label="Fechar"
          >
            <X size={10} className="text-white" />
          </button>
          <p className="font-sans text-xs text-charcoal/80 font-light leading-relaxed">
            Agende seu horário com facilidade pelo WhatsApp! 💬
          </p>
        </div>
      )}

      {/* Main button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="group relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.5)] hover:scale-110 transition-all duration-300"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <MessageCircle size={24} className="text-white relative z-10" />
      </a>
    </div>
  );
}
