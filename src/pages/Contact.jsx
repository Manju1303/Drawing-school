import { Helmet } from 'react-helmet-async';
import { Instagram, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { SectionReveal } from '../components/MotionPrimitives';

const CONTACT_CARDS = [
  {
    icon: <Instagram size={24} />,
    title: 'Instagram',
    desc: 'Follow us for daily artworks, student progress and school updates.',
    cta: 'Portfolio',
    href: 'https://www.instagram.com/_oeuvre_world_?igsh=MXBpMXludzM2dm16dg==',
    external: true,
  },
  {
    icon: <MapPin size={24} />,
    title: 'Our Studio',
    desc: 'KRK COMPLEX, Bus Stop, Perumanallur, Tiruppur, Tamil Nadu 641666.',
    cta: 'Find Us',
    href: 'https://maps.app.goo.gl/wS22D68S899A6',
    external: true,
  },
  {
    icon: <Phone size={24} />,
    title: 'Call Us',
    desc: 'Direct call for detailed enrollments and course inquiries.',
    cta: '+91 95669 51629',
    href: 'tel:+919566951629',
    external: false,
  },
  {
    icon: <Mail size={24} />,
    title: 'Email Us',
    desc: "Send us your queries and we'll respond within 24 hours.",
    cta: 'Email',
    href: 'mailto:rivyaartsschool17@gmail.com',
    external: false,
  },
];

export const Contact = () => (
  <div className="bg-[#FAF7FC] min-h-screen page-shell">
    <Helmet>
      <title>Contact Rivya School of Arts – Perumanallur, Tiruppur | Timings, Phone &amp; Map</title>
      <meta
        name="description"
        content="Visit or contact Rivya School of Arts at KRK Complex, Perumanallur, Tiruppur. Call +91 95669 51629 or email rivyaartsschool17@gmail.com. Mon–Sat 6–9 PM, Sunday 10 AM–1 PM & 5–7 PM."
      />
      <meta
        name="keywords"
        content="contact Rivya School of Arts, drawing classes Perumanallur address, art school phone number Tiruppur, KRK Complex Perumanallur, drawing classes near me Tiruppur, painting classes timings Tiruppur"
      />
      <link rel="canonical" href="https://rivyaschoolofarts.com/contact" />
      <meta property="og:title" content="Contact Rivya School of Arts – Perumanallur, Tiruppur" />
      <meta property="og:description" content="Studio location, Google Maps directions, class timings, and direct phone/email contact for Rivya School of Arts in Tiruppur." />
      <meta property="og:url" content="https://rivyaschoolofarts.com/contact" />
      <meta name="twitter:title" content="Contact Rivya School of Arts – Tiruppur" />
      <meta name="twitter:description" content="KRK Complex, Perumanallur, Tiruppur · Call +91 95669 51629." />
    </Helmet>

    <section className="container section-space">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <p className="eyebrow mb-3">Get In Touch</p>
        <h1 className="heading-page mb-4 text-[#853DA6]">
          Let's Talk <span className="italic font-normal text-[#2E193B]">Art</span>
        </h1>
        <p className="text-sm sm:text-base text-[#2E193B]/80 leading-relaxed">
          Have questions about courses or commissions? We're just a message away.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CONTACT_CARDS.map((card, i) => (
          <SectionReveal key={card.title} delay={i * 0.05} className="h-full">
            <div className="editorial-card text-center p-6 sm:p-7 flex flex-col h-full">
              <div className="w-14 h-14 rounded-full bg-[#F3EBF7] mx-auto flex items-center justify-center mb-5 text-[#853DA6] border border-[#C9A0DC]/40 shrink-0">
                {card.icon}
              </div>
              <h2 className="text-xl mb-2.5 font-serif text-[#2E193B]">{card.title}</h2>
              <p className="text-[#2E193B]/75 mb-6 text-sm leading-relaxed flex-grow">
                {card.desc}
              </p>
              <a
                href={card.href}
                {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="btn-secondary w-full !px-4 !text-[11px]"
              >
                <span>{card.cta}</span>
                {card.external && <ExternalLink size={12} className="shrink-0" />}
              </a>
            </div>
          </SectionReveal>
        ))}
      </div>

      <div className="mt-12 sm:mt-16 h-[320px] sm:h-[420px] lg:h-[460px] rounded-3xl overflow-hidden border-4 border-white shadow-[var(--shadow-card)] bg-[#F3EBF7]">
        <iframe
          title="Rivya School of Arts Location on Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.738488458704!2d77.35672057504823!3d11.206974388969199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9059712892205%3A0x4c23f6fb17d1d67a!2sRIVYA%20SCHOOL%20OF%20ARTS!5e0!3m2!1sen!2sin!4v1712398000000!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  </div>
);
