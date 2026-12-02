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
            ? 'border-2 border-[#C49A55]/60'
            : 'border border-[#B7A1CC]/40'
        }`}
      >
        {course.isCert && (
          <div className="bg-[#493449] text-[#FFFBF7] text-[11px] font-bold tracking-[0.14em] uppercase text-center py-2.5 px-4 border-b border-[#C49A55]/40">
            Govt. Certified Course — MSME Approved
          </div>
        )}

        <div className="p-6 sm:p-7 flex-grow flex flex-col gap-4">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
              course.isCert
                ? 'bg-[#C49A55]/15 text-[#825e21] border-[#C49A55]/40'
                : 'bg-[#F2EDF7] text-[#9B1843] border-[#B7A1CC]/40'
            }`}
          >
            {COURSE_ICONS[course.iconKey]}
          </div>

          <h3 className="text-xl font-bold leading-snug font-serif text-[#493449]">
            {course.name}
          </h3>

          <div
            className={`inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full w-fit text-[11px] font-bold uppercase tracking-wider ${
              course.isCert
                ? 'gold-badge'
                : 'bg-[#F2EDF7] text-[#9B1843]'
            }`}
          >
            <span>{course.duration}</span>
            <span aria-hidden="true" className="opacity-40">&bull;</span>
            <span>{course.level}</span>
          </div>

          <p className="text-[#493449]/75 leading-relaxed text-sm sm:text-[15px] flex-grow">
            {course.desc}
          </p>

          <div className="pt-3 border-t border-[#B7A1CC]/25 flex items-center justify-between gap-3">
            <span className="text-base font-bold text-[#9B1843]">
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
    <div className="bg-[#FFFBF7] min-h-screen page-shell">
      <Helmet>
        <title>Rivya School of Arts – Art Courses in Tiruppur | Drawing, Painting, Portrait &amp; More</title>
        <meta
          name="description"
          content="Explore certified drawing & painting courses at Rivya School of Arts, Tiruppur. Pencil Art, Oil Painting, Portrait, Mandala, Glass Painting, Mural Design, Mehandi, Handwriting & Spoken English. Offline & online for kids to adults."
        />
        <meta
          name="keywords"
          content="drawing courses tirupur, painting courses tirupur, mandala art classes tirupur, glass painting tirupur, portrait art tirupur, oil painting classes tirupur, art certificate course tirupur, children art classes tirupur, adult art courses tirupur, mural design tirupur, mehandi design course tirupur, handwriting improvement tirupur, spoken english tirupur, online art courses tamil nadu, acrylic painting tirupur, charcoal portrait tirupur, fabric painting tirupur, watercolor painting tirupur, pot painting tirupur"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/courses" />
      </Helmet>

      <section className="container section-space">
        <div className="text-center mb-12 md:mb-14 max-w-2xl mx-auto">
          <p className="eyebrow mb-3">Curriculum</p>
          <h1 className="heading-page mb-4 text-[#9B1843]">Our Courses</h1>
          <p className="text-sm sm:text-base md:text-lg text-[#493449]/80 leading-relaxed">
            Offline studio &amp; live online modes available. Certificates provided upon successful completion.
          </p>
        </div>

        {/* Featured MSME Certificate Programs */}
        <div className="mb-14 bg-[#F2EDF7] rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-[#B7A1CC]/35">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-serif text-[#493449]">
              Government MSME Certified Tracks
            </h2>
            <span className="gold-badge px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">
              Official Certification
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifiedCourses.map((course, idx) => renderCard(course, idx))}
          </div>
        </div>

        {/* Specialized & Hobby Art Courses */}
        <div>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-serif text-[#493449]">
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
