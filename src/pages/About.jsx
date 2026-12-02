import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Sparkles, ArrowRight } from 'lucide-react';
import { getAsset } from '../utils/assets';
import { SectionReveal } from '../components/MotionPrimitives';

export const About = () => (
  <div className="bg-[#FFFBF7] min-h-screen page-shell">
    <Helmet>
      <title>Rivya School of Arts – About Us | MSME Registered Art Institute, Tiruppur</title>
      <meta
        name="description"
        content="Rivya School of Arts – officially MSME Government-registered art institute in Perumanallur, Tiruppur. Founded by artist Thrinethraa D S. Certified courses for all ages."
      />
      <meta
        name="keywords"
        content="about Rivya School of Arts, Thrinethraa D S artist tirupur, Oeuvre World tirupur, MSME registered art institute tirupur, Udyam registration art school tirupur, government certified art school tirupur, fine arts institute perumanallur, best art teacher tirupur, art school history tirupur, who founded Rivya School of Arts"
      />
      <link rel="canonical" href="https://rivyaschoolofarts.com/about" />
    </Helmet>

    <section className="container section-space">
      <SectionReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[var(--shadow-hover)] border-4 border-white bg-[#F2EDF7]">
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
            <h1 className="heading-page mb-6 text-[#9B1843]">
              Drawing Classes in <br />
              <span className="italic font-normal text-[#493449]">Tiruppur — RSA</span>
            </h1>

            <p className="text-base sm:text-lg text-[#493449]/85 mb-5 leading-relaxed max-w-2xl">
              RIVYA SCHOOL OF ARTS is an MSME approved institute dedicated to providing professional drawing and painting training. Founded by our lead artist at Oeuvre World, we specialize in teaching students how to transform their imagination into expressive artworks.
            </p>
            <p className="text-base sm:text-lg text-[#493449]/85 mb-8 leading-relaxed max-w-2xl">
              Located in Perumanallur, Tiruppur, we offer both studio and live online classes for all age groups, from kids to adults. Our curriculum spans foundational sketching, portraiture, oil painting, Mandala, and Pot Painting.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-[#B7A1CC]/35 pt-7">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-[#9B1843] font-serif">
                  MSME Certified
                </h2>
                <p className="text-xs text-[#493449]/75 font-semibold uppercase tracking-wider">
                  Regd. Govt Institute
                </p>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-[#9B1843] font-serif">
                  6 PM – 9 PM
                </h2>
                <p className="text-xs text-[#493449]/75 font-semibold uppercase tracking-wider">
                  Mon – Sat · Sunday Open
                </p>
              </div>
            </div>

            <div className="mt-7 p-6 rounded-2xl bg-[#F2EDF7] border border-[#C49A55]/40">
              <div className="flex items-center gap-2.5 mb-2">
                <Sparkles size={17} className="text-[#C49A55] shrink-0" />
                <h3 className="font-bold text-[#493449] text-base font-serif">
                  Government MSME Registered Institute
                </h3>
              </div>
              <p className="text-sm text-[#493449]/80 leading-relaxed">
                Rivya School of Arts (located in Perumanallur, Tiruppur, Tamil Nadu) is an officially registered fine arts training provider under the Ministry of Micro, Small and Medium Enterprises (MSME / Udyam Registration, Govt. of India). All qualifying students receive valid government-approved certificates upon course completion.
              </p>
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
