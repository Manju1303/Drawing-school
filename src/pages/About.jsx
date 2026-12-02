import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { getAsset } from '../utils/assets';
import { SectionReveal } from '../components/MotionPrimitives';

export const About = () => (
  <div className="bg-[#FAF7FC] min-h-screen page-shell">
    <Helmet>
      <title>About Rivya School of Arts – Drawing &amp; Painting Institute in Perumanallur, Tiruppur</title>
      <meta
        name="description"
        content="Meet founder & lead artist Thrinethraa D S at Rivya School of Arts in Perumanallur, Tiruppur. Studio and live online drawing, sketching, portrait & painting classes for kids, teens & adults."
      />
      <meta
        name="keywords"
        content="about Rivya School of Arts, Thrinethraa D S artist Tiruppur, Oeuvre World Tiruppur, fine arts institute Perumanallur, best art teacher Tiruppur, drawing teacher Tiruppur, art academy Tiruppur, drawing classes near me Tiruppur"
      />
      <link rel="canonical" href="https://rivyaschoolofarts.com/about" />
      <meta property="og:title" content="About Rivya School of Arts – Tiruppur" />
      <meta property="og:description" content="Founded by lead artist Thrinethraa D S in Perumanallur, Tiruppur. Studio and online fine arts classes for all age groups." />
      <meta property="og:url" content="https://rivyaschoolofarts.com/about" />
      <meta name="twitter:title" content="About Rivya School of Arts – Tiruppur" />
      <meta name="twitter:description" content="Founded by lead artist Thrinethraa D S in Perumanallur, Tiruppur." />
    </Helmet>

    <section className="container section-space">
      <SectionReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[var(--shadow-hover)] border-4 border-white bg-[#F3EBF7]">
                <img
                  src={getAsset('founder.jpg')}
                  alt="Thrinethraa D S, Founder of Rivya School of Arts"
                  width={495}
                  height={619}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Our Heritage</p>
            <h1 className="heading-page mb-6 text-[#853DA6]">
              Drawing Classes in <br />
              <span className="italic font-normal text-[#2E193B]">Tiruppur — RSA</span>
            </h1>

            <p className="text-base sm:text-lg text-[#2E193B]/85 mb-5 leading-relaxed max-w-2xl">
              RIVYA SCHOOL OF ARTS is a fine arts institute dedicated to providing professional drawing and painting training. Founded by our lead artist at Oeuvre World, we specialize in teaching students how to transform their imagination into expressive artworks.
            </p>
            <p className="text-base sm:text-lg text-[#2E193B]/85 mb-8 leading-relaxed max-w-2xl">
              Located in Perumanallur, Tiruppur, we offer both studio and live online classes for all age groups, from kids to adults. Our curriculum spans foundational sketching, portraiture, oil painting, Mandala, and Pot Painting.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-[#C9A0DC]/35 pt-7">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-[#853DA6] font-serif">
                  Studio &amp; Online
                </h2>
                <p className="text-xs text-[#2E193B]/75 font-semibold uppercase tracking-wider">
                  Flexible Learning Modes
                </p>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-[#853DA6] font-serif">
                  6 PM – 9 PM
                </h2>
                <p className="text-xs text-[#2E193B]/75 font-semibold uppercase tracking-wider">
                  Mon – Sat · Sunday Open
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <Link to="/courses" className="btn-primary w-full sm:w-auto">
                Explore Our Classes <ArrowRight size={15} />
              </Link>
              <Link to="/join" className="btn-secondary w-full sm:w-auto">
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  </div>
);
