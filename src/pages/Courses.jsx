import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Palette, Sparkles, Info, Users, Star, ArrowRight } from 'lucide-react';
import { COURSES_LIST } from '../data/schoolData';
import { SectionReveal } from '../components/MotionPrimitives';

const COURSE_ICONS = {
  palette: <Palette size={20} />,
  sparkles: <Sparkles size={20} />,
  info: <Info size={20} />,
  users: <Users size={20} />,
  star: <Star size={20} />,
};

export const Courses = () => {
  const certifiedCourses = COURSES_LIST.filter((c) => c.isCert);
  const regularCourses = COURSES_LIST.filter((c) => !c.isCert);

  const renderCard = (course, idx) => (
    <SectionReveal key={course.name} delay={Math.min(idx * 0.04, 0.16)} className="h-full">
      <div
        className={`h-full rounded-3xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-200 hover:-translate-y-1 flex flex-col overflow-hidden bg-white ${
          course.isCert
            ? 'border-2 border-[#C9A0DC]/60'
            : 'border border-[#C9A0DC]/40'
        }`}
      >
        <div className="p-6 sm:p-7 flex-grow flex flex-col gap-4">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
              course.isCert
                ? 'bg-[#C9A0DC]/15 text-[#825e21] border-[#C9A0DC]/40'
                : 'bg-[#F3EBF7] text-[#853DA6] border-[#C9A0DC]/40'
            }`}
          >
            {COURSE_ICONS[course.iconKey]}
          </div>

          <h3 className="text-xl font-bold leading-snug font-serif text-[#2E193B]">
            {course.name}
          </h3>

          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full w-fit text-[11px] font-bold uppercase tracking-wider bg-[#F3EBF7] text-[#853DA6]">
            <span>{course.duration}</span>
            <span aria-hidden="true" className="opacity-40">&bull;</span>
            <span>{course.level}</span>
          </div>

          <p className="text-[#2E193B]/75 leading-relaxed text-sm sm:text-[15px] flex-grow">
            {course.desc}
          </p>

          <div className="pt-3 border-t border-[#C9A0DC]/25 flex items-center justify-between gap-3">
            <span className="text-base font-bold text-[#853DA6]">
              {course.price}
            </span>
          </div>

          <Link to="/join" className="btn-primary w-full">
            Enquire Now <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </SectionReveal>
  );

  return (
    <div className="bg-[#FAF7FC] min-h-screen page-shell">
      <Helmet>
        <title>Drawing &amp; Painting Courses in Tiruppur – Pencil, Portrait, Oil &amp; Mandala | Rivya School of Arts</title>
        <meta
          name="description"
          content="Explore 13 drawing, painting & skill courses at Rivya School of Arts, Tiruppur: Pencil Sketching, Portrait Art, Oil & Acrylic Painting, Mandala, Glass & Pot Painting, Mural, Mehandi & Handwriting. Online & offline."
        />
        <meta
          name="keywords"
          content="drawing courses Tiruppur, painting courses Tiruppur, pencil drawing classes, portrait art course, charcoal portrait classes, oil painting classes Tiruppur, acrylic painting course, mandala art classes, glass painting classes, pot painting course, mural design classes, mehandi design course Tiruppur, handwriting improvement classes, spoken english Tiruppur, kids art classes Tiruppur, online drawing classes India"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/courses" />
        <meta property="og:title" content="Art Courses – Drawing, Painting, Portrait &amp; Craft | Rivya School of Arts" />
        <meta property="og:description" content="Explore pencil sketching, portrait art, oil & acrylic painting, mandala, glass painting, pot painting, mural & handwriting courses in Tiruppur and online." />
        <meta property="og:url" content="https://rivyaschoolofarts.com/courses" />
        <meta name="twitter:title" content="Drawing &amp; Painting Courses | Rivya School of Arts, Tiruppur" />
        <meta name="twitter:description" content="13 drawing, painting, craft & skill courses available offline in Tiruppur and live online." />
      </Helmet>

      <section className="container section-space">
        <div className="text-center mb-12 md:mb-14 max-w-2xl mx-auto">
          <p className="eyebrow mb-3">Curriculum</p>
          <h1 className="heading-page mb-4 text-[#853DA6]">Our Courses</h1>
          <p className="text-sm sm:text-base md:text-lg text-[#2E193B]/80 leading-relaxed">
            Offline studio &amp; live online modes available. Certificates provided upon successful completion.
          </p>
        </div>

        {/* Featured Certificate Programs */}
        <div className="mb-14 bg-[#F3EBF7] rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-[#C9A0DC]/35">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-serif text-[#2E193B]">
              Structured Certificate Courses
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifiedCourses.map((course, idx) => renderCard(course, idx))}
          </div>
        </div>

        {/* Specialized & Hobby Art Courses */}
        <div>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-serif text-[#2E193B]">
              Specialized &amp; Skill Programs
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularCourses.map((course, idx) => renderCard(course, idx))}
          </div>
        </div>
      </section>
    </div>
  );
};
