import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Award, Brush, Clock, Users, ArrowRight, Phone, Mail, MapPin, Instagram, X } from 'lucide-react';
import { getAsset } from '../utils/assets';
import { HERO_SLIDES, WHY_RIVYA, FEATURED_PROGRAMMES } from '../data/schoolData';
import { SectionReveal } from '../components/MotionPrimitives';
import { FaqSection } from '../components/FaqSection';

const BENEFIT_ICONS = {
  award: <Award size={22} />,
  brush: <Brush size={22} />,
  clock: <Clock size={22} />,
  users: <Users size={22} />,
};

export const Home = () => {
  const [showPoster, setShowPoster] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    if (!showPoster) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPoster(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPoster]);

  return (
    <div className="bg-[#FAF7FC]">
      <Helmet>
        <title>Rivya School of Arts – Drawing, Painting &amp; Portrait Classes in Tiruppur | Online &amp; Studio</title>
        <meta
          name="description"
          content="Join Rivya School of Arts in Perumanallur, Tiruppur for kids & adults drawing classes, oil & acrylic painting, portrait sketching, mandala art, and custom portrait commissions. Offline & live online batches."
        />
        <meta
          name="keywords"
          content="Rivya School of Arts, drawing classes Tiruppur, painting classes Tiruppur, art school Tiruppur, drawing school Perumanallur, art classes near me, best drawing classes in Tiruppur, kids drawing classes Tiruppur, pencil drawing classes, portrait drawing classes, oil painting classes, acrylic painting classes, mandala art classes, glass painting classes, pot painting classes, summer drawing camp Tiruppur, online drawing classes Tamil Nadu, custom pencil portrait Tiruppur"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/" />
        <meta property="og:title" content="Rivya School of Arts – Drawing, Painting &amp; Portrait Classes in Tiruppur" />
        <meta
          property="og:description"
          content="Studio & live online drawing, oil painting, mandala, and portrait classes for kids, teens & adults in Perumanallur, Tiruppur."
        />
        <meta property="og:url" content="https://rivyaschoolofarts.com/" />
        <meta name="twitter:title" content="Rivya School of Arts – Drawing &amp; Painting Classes in Tiruppur" />
        <meta name="twitter:description" content="Studio & live online drawing, painting, portrait & mandala classes for all ages in Perumanallur, Tiruppur." />
      </Helmet>

      {/* B. Hero Section – Editorial Split on Light Lavender Rounded Canvas */}
      <section className="pt-24 pb-10 sm:pt-28 sm:pb-14">
        <div className="container">
          <div className="bg-gradient-to-br from-[#F3EBF7] via-[#DEC5EA]/45 to-[#C9A0DC]/25 rounded-[2rem] sm:rounded-[2.75rem] border border-[#C9A0DC]/60 p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Editorial Text Column */}
              <div className="lg:col-span-6 flex flex-col items-start">
                <div className="flex items-center gap-3 mb-5">
                  <span className="lavender-rule" aria-hidden="true" />
                  <span className="eyebrow">Fine Arts Institute · Tiruppur</span>
                </div>

                <h1 className="heading-hero text-[#2E193B] mb-5">
                  Where Creativity Finds Its{' '}
                  <span className="italic font-normal text-[#853DA6]">Expression.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#2E193B]/80 mb-8 leading-relaxed max-w-lg">
                  Discover the joy of drawing and painting in a creative environment that encourages imagination, artistic skills and self-expression.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto">
                  <Link to="/courses" className="btn-primary w-full sm:w-auto">
                    Explore Our Classes <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/commission"
                    className="btn-primary w-full sm:w-auto !bg-[#46205E] hover:!bg-[#331547] !shadow-[0_10px_22px_-8px_rgba(70,32,94,0.45)]"
                  >
                    Order Now <ArrowRight size={15} />
                  </Link>
                  <Link to="/join" className="btn-secondary w-full sm:w-auto">
                    Enquire Now
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPoster(true)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#853DA6] hover:text-[#2E193B] transition-colors py-1"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C9A0DC]" aria-hidden="true" />
                  View Special Summer Schedule
                </button>
              </div>

              {/* Editorial Hero Photography Column */}
              <div className="lg:col-span-6">
                <div className="relative rounded-[1.75rem] sm:rounded-[2.25rem] overflow-hidden border border-[#C9A0DC]/35 shadow-[var(--shadow-hover)] bg-[#2E193B] aspect-square max-w-[520px] mx-auto lg:ml-auto">
                  {HERO_SLIDES.map((slide, idx) => (
                    <picture
                      key={slide.src}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                        currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <source
                        srcSet={`${slide.webp480} 480w, ${slide.webp900} 900w`}
                        sizes="(max-width: 1023px) 92vw, 45vw"
                        type="image/webp"
                      />
                      <img
                        src={slide.src}
                        alt={slide.title}
                        width={slide.width}
                        height={slide.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        decoding={idx === 0 ? 'sync' : 'async'}
                        className="w-full h-full object-cover"
                      />
                    </picture>
                  ))}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#331547]/90 via-[#331547]/20 to-transparent z-20 pointer-events-none" />

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 z-30">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A0DC] mb-1">
                      {HERO_SLIDES[currentSlide].tag}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-[#FAF7FC] mb-1">
                      {HERO_SLIDES[currentSlide].title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#FAF7FC]/80 mb-4 max-w-md">
                      {HERO_SLIDES[currentSlide].desc}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-white/20">
                      <div className="flex items-center gap-2">
                        {HERO_SLIDES.map((slide, idx) => (
                          <button
                            key={slide.title}
                            type="button"
                            aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                            onClick={() => setCurrentSlide(idx)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              currentSlide === idx ? 'w-7 bg-[#C9A0DC]' : 'w-2 bg-white/45 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[#FAF7FC]/75 tracking-widest">
                        0{currentSlide + 1} / 0{HERO_SLIDES.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Full-Width Art Gallery Showcase (Asymmetrical Composition) */}
      <section className="bg-[#FAF7FC] section-space">
        <div className="container">
          <SectionReveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
              <div>
                <p className="eyebrow mb-2">Studio &amp; Works</p>
                <h2 className="heading-section text-[#853DA6]">
                  Inside the Studio &amp; Gallery
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#853DA6] hover:text-[#2E193B] transition-colors py-1"
              >
                Explore Full Gallery <ArrowRight size={15} />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Primary Studio Photograph */}
            <SectionReveal className="lg:col-span-7">
              <Link
                to="/gallery"
                className="group block h-full rounded-[1.75rem] overflow-hidden border border-[#C9A0DC]/35 bg-white shadow-[var(--shadow-card)] flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-[#331547]">
                  <picture>
                    <source srcSet="/optimized/group_students.webp" type="image/webp" />
                    <img
                      src={getAsset('group_students.jpg')}
                      alt="Students practicing drawing and painting at Rivya School of Arts"
                      width={739}
                      height={415}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </picture>
                </div>
                <div className="p-6 sm:p-7 flex items-center justify-between gap-4 mt-auto">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#853DA6] block mb-1">
                      Studio Sessions
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#2E193B]">
                      Guided Practice Across All Age Groups
                    </h3>
                  </div>
                  <ArrowRight size={18} className="text-[#853DA6] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            </SectionReveal>

            {/* Asymmetrical Stacked Artwork Pair */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <SectionReveal delay={0.06}>
                <Link
                  to="/gallery"
                  className="group rounded-[1.75rem] overflow-hidden border border-[#C9A0DC]/35 bg-white shadow-[var(--shadow-card)] flex items-center gap-4 p-4 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="w-28 sm:w-32 aspect-square rounded-2xl overflow-hidden bg-[#331547] shrink-0">
                    <img
                      src={getAsset('painting_justice.jpg')}
                      alt="Acrylic and canvas artwork"
                      width={444}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#853DA6] block mb-1">
                      Oil &amp; Acrylic
                    </span>
                    <h3 className="text-lg font-serif text-[#2E193B] mb-1">Artistic Visions</h3>
                    <p className="text-xs sm:text-sm text-[#2E193B]/75 line-clamp-2">
                      Expressive canvas brushwork and color mastery.
                    </p>
                  </div>
                </Link>
              </SectionReveal>

              <SectionReveal delay={0.12}>
                <Link
                  to="/commission"
                  className="group rounded-[1.75rem] overflow-hidden border border-[#C9A0DC]/35 bg-white shadow-[var(--shadow-card)] flex items-center gap-4 p-4 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="w-28 sm:w-32 aspect-[4/3] rounded-2xl overflow-hidden bg-[#331547] p-2 flex items-center justify-center shrink-0">
                    <img
                      src={getAsset('portrait_couple.jpg')}
                      alt="Charcoal couple portrait commission"
                      width={269}
                      height={188}
                      loading="lazy"
                      decoding="async"
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#853DA6] block mb-1">
                      Commissions
                    </span>
                    <h3 className="text-lg font-serif text-[#2E193B] mb-1">Custom Portraits</h3>
                    <p className="text-xs sm:text-sm text-[#2E193B]/75 line-clamp-2">
                      Handcrafted pencil and charcoal gifts crafted to order.
                    </p>
                  </div>
                </Link>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* D. Signature Dark Overlay Banner */}
      <section className="py-4 sm:py-6">
        <div className="container">
          <div className="relative rounded-[2rem] sm:rounded-[2.75rem] overflow-hidden bg-[#46205E] text-[#FAF7FC] px-6 py-14 sm:px-12 sm:py-20 text-center">
            <picture aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none">
              <source
                srcSet="/optimized/hero_slide_3-480.webp 480w, /optimized/hero_slide_3-900.webp 900w"
                sizes="100vw"
                type="image/webp"
              />
              <img
                src={getAsset('hero_slide_3.jpg')}
                alt=""
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-20"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-b from-[#46205E]/85 via-[#46205E]/80 to-[#331547]/95 pointer-events-none" />

            <SectionReveal className="relative z-10 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="lavender-rule" aria-hidden="true" />
                <span className="eyebrow !text-[#C9A0DC]">Fine Arts Education</span>
                <span className="lavender-rule" aria-hidden="true" />
              </div>
              <h2 className="heading-section text-[#FAF7FC] mb-4">
                Learn the Art of Drawing and Storytelling.
              </h2>
              <p className="text-sm sm:text-base text-[#FAF7FC]/80 mb-8 leading-relaxed max-w-xl mx-auto">
                Whether picking up a pencil for the first time or preparing for advanced portraiture, our studio in Perumanallur and live online sessions guide every stroke.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to="/join"
                  className="btn-primary w-full sm:w-auto !bg-[#853DA6] hover:!bg-[#6D2E8A]"
                >
                  Enquire Now <ArrowRight size={15} />
                </Link>
                <Link
                  to="/courses"
                  className="btn-secondary w-full sm:w-auto !border-[#C9A0DC] !text-[#FAF7FC] hover:!bg-[#C9A0DC] hover:!text-[#331547]"
                >
                  Explore Classes
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* E. Why Choose Rivya */}
      <section className="bg-[#F3EBF7] section-space mt-10">
        <div className="container">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="eyebrow mb-2.5">Why Choose Rivya</p>
              <h2 className="heading-section text-[#853DA6]">
                Crafted for Authentic Artistic Growth
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_RIVYA.map((item, idx) => (
              <SectionReveal key={item.title} delay={idx * 0.05} className="h-full">
                <div className="editorial-card p-6 sm:p-7 h-full flex flex-col">
                  <div className="w-11 h-11 rounded-2xl bg-[#F3EBF7] text-[#853DA6] border border-[#C9A0DC]/40 flex items-center justify-center mb-5 shrink-0">
                    {BENEFIT_ICONS[item.iconKey]}
                  </div>
                  <h3 className="text-lg font-serif text-[#2E193B] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#2E193B]/75 leading-relaxed">{item.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. Classes & Learning Programmes */}
      <section className="bg-[#FAF7FC] section-space">
        <div className="container">
          <SectionReveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
              <div>
                <p className="eyebrow mb-2">Curriculum</p>
                <h2 className="heading-section text-[#853DA6]">
                  Classes &amp; Learning Programmes
                </h2>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#853DA6] hover:text-[#2E193B] transition-colors py-1"
              >
                View All 13 Courses <ArrowRight size={15} />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PROGRAMMES.map((prog, idx) => (
              <SectionReveal key={prog.title} delay={idx * 0.05} className="h-full">
                <div className="editorial-card overflow-hidden flex flex-col h-full group">
                  <div className="aspect-[4/3] bg-[#F3EBF7] overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      width={prog.width}
                      height={prog.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-serif text-[#2E193B] mb-2 leading-snug">
                        {prog.title}
                      </h3>
                      <p className="text-sm text-[#2E193B]/75 leading-relaxed">{prog.desc}</p>
                    </div>
                    <Link
                      to={prog.link}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#853DA6] hover:text-[#2E193B] pt-3 border-t border-[#C9A0DC]/25"
                    >
                      Enquire <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. About Rivya + Founder Philosophy */}
      <section className="bg-[#F3EBF7] section-space">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <SectionReveal className="lg:col-span-5">
              <div className="relative max-w-md mx-auto">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-white shadow-[var(--shadow-hover)] bg-white">
                  <img
                    src={getAsset('founder.jpg')}
                    alt="Thrinethraa D S, Lead Artist and Founder of Rivya School of Arts"
                    width={495}
                    height={619}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-7">
              <p className="eyebrow mb-3">About Rivya</p>
              <h2 className="heading-section text-[#853DA6] mb-5">
                Nurturing Artists in Perumanallur, Tiruppur
              </h2>
              <p className="text-base text-[#2E193B]/85 leading-relaxed mb-4 max-w-2xl">
                Rivya School of Arts is a dedicated fine arts institute founded by lead artist Thrinethraa D S at Oeuvre World. Through both studio and live online sessions, students build mastery from foundational sketching to portraits, oil painting, and traditional arts.
              </p>

              <blockquote className="my-7 p-6 rounded-2xl bg-white border-l-4 border-[#C9A0DC] shadow-[var(--shadow-card)]">
                <p className="font-serif italic text-lg sm:text-xl text-[#2E193B] leading-relaxed mb-3">
                  &ldquo;Every canvas is a journey, and every stroke tells a story. At RSA, we don't just teach art; we nurture the creator within you.&rdquo;
                </p>
                <footer className="text-xs font-bold uppercase tracking-[0.16em] text-[#853DA6]">
                  Thrinethraa D S · Lead Artist &amp; Founder
                </footer>
              </blockquote>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link to="/about" className="btn-primary w-full sm:w-auto">
                  Read Our Story <ArrowRight size={15} />
                </Link>
                <Link to="/gallery" className="btn-secondary w-full sm:w-auto">
                  View Student &amp; Studio Works
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* J. Contact & Enquiry Section */}
      <section className="bg-[#FAF7FC] section-space">
        <div className="container">
          <SectionReveal>
            <div className="bg-[#F3EBF7] rounded-[2rem] sm:rounded-[2.5rem] border border-[#C9A0DC]/35 p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-3">Begin Your Journey</p>
                <h2 className="heading-section text-[#853DA6] mb-4">
                  Enquire About Classes or Commissions
                </h2>
                <p className="text-sm sm:text-base text-[#2E193B]/80 mb-6 max-w-xl leading-relaxed">
                  Visit our studio in Perumanallur, Tiruppur or connect with us directly for batch timings, art courses, and custom artwork orders.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2E193B]">
                  <a href="tel:+919566951629" className="flex items-center gap-3 hover:text-[#853DA6] transition-colors">
                    <Phone size={16} className="text-[#853DA6] shrink-0" />
                    <span>+91 95669 51629</span>
                  </a>
                  <a href="mailto:rivyaartsschool17@gmail.com" className="flex items-center gap-3 hover:text-[#853DA6] transition-colors min-w-0">
                    <Mail size={16} className="text-[#853DA6] shrink-0" />
                    <span className="truncate">rivyaartsschool17@gmail.com</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-[#853DA6] shrink-0" />
                    <span>KRK Complex, Perumanallur, Tiruppur</span>
                  </div>
                  <a
                    href="https://www.instagram.com/_oeuvre_world_?igsh=MXBpMXludzM2dm16dg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#853DA6] transition-colors"
                  >
                    <Instagram size={16} className="text-[#853DA6] shrink-0" />
                    <span>@_oeuvre_world_</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
                <Link to="/join" className="btn-primary w-full sm:w-auto lg:w-64">
                  Enquire Now <ArrowRight size={15} />
                </Link>
                <Link to="/commission" className="btn-secondary w-full sm:w-auto lg:w-64">
                  Commission Custom Art
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <FaqSection />

      {/* Summer Offer Schedule Modal */}
      {showPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Special Summer Classes Offer"
          className="fixed inset-0 z-[1200] flex items-center justify-center p-4 sm:p-6 bg-[#331547]/85 backdrop-blur-md"
          onClick={() => setShowPoster(false)}
        >
          <div
            className="relative z-10 max-w-xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#C9A0DC]/40 shadow-2xl bg-[#FAF7FC] p-5 sm:p-8 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close Summer Offer Poster"
              onClick={() => setShowPoster(false)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-10 h-10 bg-[#2E193B] hover:bg-[#853DA6] rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X size={20} />
            </button>

            <picture>
              <source srcSet="/optimized/poster_summer.webp" type="image/webp" />
              <img
                src={getAsset('poster_summer.jpg')}
                alt="Summer Offer Poster"
                width={800}
                height={1132}
                className="w-full h-auto max-h-[58vh] object-contain rounded-2xl mx-auto"
              />
            </picture>

            <div className="mt-5 text-center bg-[#F3EBF7] p-5 rounded-2xl border border-[#C9A0DC]/40">
              <h3 className="text-2xl font-serif text-[#853DA6] mb-3">Special Summer Classes</h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-[#2E193B] text-sm">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#853DA6] shrink-0" />
                  <span>
                    Mon–Sat: <strong>6:00 PM – 9:00 PM</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#853DA6] shrink-0" />
                  <span>
                    Sunday: <strong>10:00 AM – 1:00 PM | 5:00 PM – 7:00 PM</strong>
                  </span>
                </div>
              </div>
              <Link
                to="/join"
                onClick={() => setShowPoster(false)}
                className="btn-primary mt-5"
              >
                Enquire for Summer Batch
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
