import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/schoolData';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[1000] h-20 flex items-center transition-all duration-200 ${
          isScrolled
            ? 'bg-[#FFFBF7]/95 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(73,52,73,0.14)] border-b border-[#B7A1CC]/35'
            : 'bg-[#FFFBF7]/90 backdrop-blur-sm border-b border-[#B7A1CC]/25'
        }`}
      >
        <nav aria-label="Primary Navigation" className="container flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 min-w-0 group">
            <picture className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#C49A55]/40 bg-white">
              <source srcSet="/optimized/logo-128.webp" type="image/webp" />
              <img
                src="/optimized/logo-128.png"
                alt="Rivya School of Arts Logo"
                width={44}
                height={44}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </picture>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-sm sm:text-base font-serif font-bold text-[#9B1843] tracking-tight truncate">
                Rivya School of Arts
              </span>
              <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#493449]/70 truncate">
                Fine Arts Institute
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8 shrink-0">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[#9B1843] font-semibold'
                      : 'text-[#493449]/80 hover:text-[#9B1843]'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C49A55] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
            <Link to="/join" className="btn-primary !min-h-[42px] !px-6 !py-2">
              Enquire Now
            </Link>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 bg-[#F2EDF7] text-[#9B1843] border border-[#B7A1CC]/40 hover:bg-[#9B1843] hover:text-white transition-colors duration-200"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[1100] bg-[#FFFBF7] lg:hidden flex flex-col justify-between px-6 py-7 overflow-y-auto animate-modal-in"
        >
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#B7A1CC]/30">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 min-w-0">
              <picture className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#C49A55]/40 bg-white">
                <source srcSet="/optimized/logo-128.webp" type="image/webp" />
                <img
                  src="/optimized/logo-128.png"
                  alt="Rivya School of Arts Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </picture>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-sm font-serif font-bold text-[#9B1843] truncate">
                  Rivya School of Arts
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#493449]/70 font-medium truncate">
                  Fine Arts Institute
                </span>
              </div>
            </Link>
            <button
              type="button"
              aria-label="Close Navigation Menu"
              onClick={() => setIsMenuOpen(false)}
              className="w-11 h-11 rounded-xl bg-[#F2EDF7] text-[#493449] hover:bg-[#9B1843] hover:text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <X size={21} />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="flex flex-col items-center gap-2 my-auto py-8">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`w-full max-w-xs text-center py-3 px-4 rounded-2xl font-serif text-2xl transition-colors ${
                location.pathname === '/'
                  ? 'text-[#9B1843] bg-[#F2EDF7]'
                  : 'text-[#493449] hover:text-[#9B1843] hover:bg-[#F2EDF7]/60'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`w-full max-w-xs text-center py-3 px-4 rounded-2xl font-serif text-2xl transition-colors ${
                    isActive
                      ? 'text-[#9B1843] bg-[#F2EDF7]'
                      : 'text-[#493449] hover:text-[#9B1843] hover:bg-[#F2EDF7]/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-5 border-t border-[#B7A1CC]/30 flex flex-col items-center">
            <Link
              to="/join"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary w-full max-w-xs"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
