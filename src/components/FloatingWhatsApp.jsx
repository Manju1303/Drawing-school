import { Phone } from 'lucide-react';

export const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/919566951629?text=Hello%20Rivya%20School%20of%20Arts!%20I%20would%20like%20to%20know%20more%20about%20your%20courses."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    title="Chat on WhatsApp"
    className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[950] bg-[#853DA6] hover:bg-[#6D2E8A] text-white h-12 px-3.5 rounded-full shadow-[0_10px_24px_rgba(70,32,94,0.3)] flex items-center justify-center border border-[#C9A0DC]/60 transition-transform duration-200 hover:-translate-y-0.5 group"
  >
    <Phone size={19} className="shrink-0 text-[#FAF7FC]" />
    <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] transition-all duration-200 ease-out text-xs font-bold pl-0 group-hover:pl-2">
      WhatsApp Us
    </span>
  </a>
);
