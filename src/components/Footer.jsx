import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#493449] text-[#FFFBF7] pt-16 pb-10 border-t border-[#C49A55]/30">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <picture className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#C49A55]/50 bg-white">
                <source srcSet="/optimized/logo-128.webp" type="image/webp" />
                <img
                  src="/optimized/logo-128.png"
                  alt="Rivya School of Arts Logo"
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </picture>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-serif font-bold text-[#FFFBF7]">
                  Rivya School of Arts
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#C49A55] font-semibold">
                  MSME Govt. Registered
                </span>
              </div>
            </Link>
            <p className="text-[#FFFBF7]/75 mb-6 text-sm leading-relaxed max-w-sm">
              Founded by professional artists, RSA is dedicated to teaching fine arts and creating unique commission pieces in Perumanallur, Tiruppur.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/_oeuvre_world_?igsh=MXBpMXludzM2dm16dg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 border border-[#C49A55]/40 text-[#C49A55] flex items-center justify-center hover:bg-[#9B1843] hover:text-white hover:border-[#9B1843] transition-colors duration-200"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-base font-serif font-bold text-[#FFFBF7] mb-5 pb-2 border-b border-[#C49A55]/25 w-fit">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-[#FFFBF7]/75">
              <li><Link to="/about" className="hover:text-[#C49A55] transition-colors">About RSA</Link></li>
              <li><Link to="/courses" className="hover:text-[#C49A55] transition-colors">Our Courses</Link></li>
              <li><Link to="/gallery" className="hover:text-[#C49A55] transition-colors">Art Gallery</Link></li>
              <li><Link to="/commission" className="hover:text-[#C49A55] transition-colors">Commissions</Link></li>
              <li><Link to="/join" className="hover:text-[#C49A55] transition-colors">Enquire Now</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-base font-serif font-bold text-[#FFFBF7] mb-5 pb-2 border-b border-[#C49A55]/25 w-fit">
              Studio &amp; Contact
            </h4>
            <ul className="flex flex-col gap-3.5 text-[#FFFBF7]/80 text-sm">
              <li>
                <a href="tel:+919566951629" className="flex items-center gap-3 group hover:text-[#C49A55] transition-colors">
                  <span className="w-9 h-9 rounded-full bg-white/10 text-[#C49A55] flex items-center justify-center shrink-0 group-hover:bg-[#9B1843] group-hover:text-white transition-colors">
                    <Phone size={15} />
                  </span>
                  <span>+91 95669 51629</span>
                </a>
              </li>
              <li>
                <a href="mailto:rivyaartsschool17@gmail.com" className="flex items-center gap-3 group hover:text-[#C49A55] transition-colors min-w-0">
                  <span className="w-9 h-9 rounded-full bg-white/10 text-[#C49A55] flex items-center justify-center shrink-0 group-hover:bg-[#9B1843] group-hover:text-white transition-colors">
                    <Mail size={15} />
                  </span>
                  <span className="break-all">rivyaartsschool17@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white/10 text-[#C49A55] flex items-center justify-center shrink-0">
                  <MapPin size={15} />
                </span>
                <span>KRK Complex, Perumanallur, Tiruppur, TN</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-white/10 text-[#C49A55] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={15} />
                </span>
                <div className="text-xs leading-relaxed text-[#FFFBF7]/75">
                  <div><span className="font-semibold text-[#FFFBF7]">Mon – Sat:</span> 6:00 PM – 9:00 PM</div>
                  <div className="mt-1"><span className="font-semibold text-[#FFFBF7]">Sunday:</span> 10:00 AM – 1:00 PM &amp; 5:00 PM – 7:00 PM</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-base font-serif font-bold text-[#FFFBF7] mb-5 pb-2 border-b border-[#C49A55]/25 w-fit">
              Connect
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-[#FFFBF7]/75">
              <li>
                <a
                  href="https://www.instagram.com/_oeuvre_world_?igsh=MXBpMXludzM2dm16dg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C49A55] transition-colors"
                >
                  Instagram Portfolio
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/wS22D68S899A6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C49A55] transition-colors"
                >
                  Google Maps
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C49A55] transition-colors">
                  Visit Studio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center text-[#FFFBF7]/65 text-xs gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Rivya School of Arts. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://wa.me/919566951629?text=Hi%2C%20I%20have%20a%20question%20about%20Rivya%20School%20of%20Arts"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C49A55] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="mailto:rivyaartsschool17@gmail.com?subject=Terms%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C49A55] transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
