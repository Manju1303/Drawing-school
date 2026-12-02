import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Palette,
  Clock,
  Sparkles,
  ChevronDown,
  Star,
  ArrowRight,
} from 'lucide-react';
import { getAsset } from '../utils/assets';
import { FEES_MAP } from '../data/schoolData';

export const JoinNow = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    duration: '',
    mode: '',
    ageGroup: '',
  });
  const [totalFees, setTotalFees] = useState(0);

  const handleUpdate = (field, value) => {
    const updated = { ...formData, [field]: value };
    if (field === 'course') {
      const durations = FEES_MAP[value] ? Object.keys(FEES_MAP[value]) : [];
      updated.duration = durations.length === 1 ? durations[0] : '';
    }
    setFormData(updated);

    if (updated.course && updated.duration && FEES_MAP[updated.course]) {
      setTotalFees(FEES_MAP[updated.course][updated.duration] || 0);
    } else {
      setTotalFees(0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.course || !formData.duration || !formData.mode) {
      alert('Please select a course, duration, and preferred mode.');
      return;
    }

    const data = new FormData();
    data.append('_subject', 'New Course Application - Rivya School of Arts');
    data.append('_replyto', formData.email || 'rivyaartsschool17@gmail.com');
    data.append('Full Name', formData.name);
    data.append('Phone Number', formData.phone);
    data.append('Email Address', formData.email || 'N/A');
    data.append('Age Group', formData.ageGroup);
    data.append('Selected Course', formData.course);
    data.append('Selected Duration', formData.duration);
    data.append('Preferred Mode', formData.mode);
    data.append('Total Fees', `₹${totalFees}`);

    try {
      const formspreeUrl = 'https://formspree.io/f/rivyaartsschool17@gmail.com';
      if (!formspreeUrl.includes('@')) {
        await fetch(formspreeUrl, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });
      }
    } catch (_err) {
      // Fall back directly to WhatsApp submission below
    }

    const message = `Hello Rivya School of Arts! I want to enroll in a course:
• Name: ${formData.name}
• Phone: ${formData.phone}
• Email: ${formData.email || 'N/A'}
• Age Group: ${formData.ageGroup}
• Selected Course: ${formData.course}
• Selected Duration: ${formData.duration}
• Preferred Mode: ${formData.mode}
• Total Fees: ₹${totalFees}`;

    const whatsappUrl = `https://wa.me/919566951629?text=${encodeURIComponent(message)}`;

    setSubmitted(true);

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 800);
  };

  return (
    <div className="bg-[#FAF7FC] min-h-screen page-shell">
      <Helmet>
        <title>Enroll in Drawing &amp; Painting Classes – Join Rivya School of Arts, Tiruppur</title>
        <meta
          name="description"
          content="Apply online to join drawing, painting, portrait, or mandala classes at Rivya School of Arts in Perumanallur, Tiruppur. Choose kids, teens, or adult batches in studio or live online modes."
        />
        <meta
          name="keywords"
          content="enroll drawing classes Tiruppur, join art school Perumanallur, drawing class admission Tiruppur, kids painting class registration, online drawing class enrollment, Rivya School of Arts fees, art class enquiry Tiruppur"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/join" />
        <meta property="og:title" content="Join Rivya School of Arts – Course Enrollment" />
        <meta property="og:description" content="Enroll in studio or live online drawing, portrait, oil painting & craft classes for kids, teens, and adults." />
        <meta property="og:url" content="https://rivyaschoolofarts.com/join" />
        <meta name="twitter:title" content="Enroll at Rivya School of Arts – Tiruppur" />
        <meta name="twitter:description" content="Quick online enrollment for drawing and painting classes in Tiruppur & online." />
      </Helmet>

      <section className="container section-space">
        <div className="text-center mb-10 sm:mb-12 max-w-2xl mx-auto">
          <p className="eyebrow mb-3">Admissions &amp; Enquiry</p>
          <h1 className="heading-page mb-4 text-[#853DA6]">
            Join <span className="italic font-normal text-[#2E193B]">Rivya</span> Today
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-[#2E193B]/80 leading-relaxed">
            Take the first step on your artistic journey. Fill in your details below and our team will get back to you within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl p-7 sm:p-10 text-center shadow-[var(--shadow-card)] border border-[#C9A0DC]/40 max-w-2xl mx-auto animate-modal-in">
            <h2 className="text-2xl sm:text-3xl font-serif text-[#853DA6] mb-3">Application Received!</h2>
            <p className="text-[#2E193B]/80 text-sm sm:text-base leading-relaxed mb-6 max-w-lg mx-auto">
              Thank you for enrolling at Rivya School of Arts. Our team will reach out within 24 hours.
            </p>
            <div className="bg-[#F3EBF7] rounded-2xl p-5 text-sm text-[#2E193B] text-left mb-7 border border-[#C9A0DC]/40">
              <p className="font-bold text-[#853DA6] mb-2.5">What Happens Next?</p>
              <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                <li>
                  Our team calls you within <strong>24 hours</strong> to confirm your enrollment
                </li>
                <li>
                  We guide you on the <strong>joining date and batch timing</strong>
                </li>
                <li>
                  Bring your enthusiasm — <strong>art materials guidance</strong> is included
                </li>
              </ol>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link to="/" className="btn-primary w-full sm:w-auto">
                Back to Home
              </Link>
              <a
                href="https://wa.me/919566951629?text=Hi%21%20I%20just%20enrolled%20at%20Rivya%20School%20of%20Arts%21"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#C9A0DC]/40 shadow-[var(--shadow-card)] w-full min-w-0">
              <div className="border-b border-[#C9A0DC]/30 pb-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#2E193B] font-serif">
                  Enrollment &amp; Enquiry Form
                </h2>
                <p className="text-xs sm:text-sm text-[#2E193B]/70 mt-1">
                  Fill out your details to reserve your RSA course slot.
                </p>
              </div>

              <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="flex flex-col w-full">
                  <label
                    htmlFor="join_name"
                    className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                  >
                    <User size={14} className="text-[#853DA6]" /> Your Name *
                  </label>
                  <input
                    id="join_name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleUpdate('name', e.target.value)}
                    className="w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none font-medium placeholder:text-[#2E193B]/45"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col w-full">
                  <label
                    htmlFor="join_email"
                    className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                  >
                    <Mail size={14} className="text-[#853DA6]" /> Email Address
                  </label>
                  <input
                    id="join_email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleUpdate('email', e.target.value)}
                    className="w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none font-medium placeholder:text-[#2E193B]/45"
                    placeholder="Your email for confirmation"
                  />
                </div>

                {/* Phone + Age Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <div className="flex flex-col w-full min-w-0">
                    <label
                      htmlFor="join_phone"
                      className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                    >
                      <Phone size={14} className="text-[#853DA6]" /> Phone Number *
                    </label>
                    <div className="flex w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 rounded-xl overflow-hidden focus-within:border-[#853DA6] focus-within:bg-white transition-colors">
                      <span className="bg-[#F3EBF7] border-r border-[#C9A0DC]/40 px-3 py-3.5 text-[#2E193B] text-sm font-bold flex items-center select-none shrink-0">
                        +91
                      </span>
                      <input
                        id="join_phone"
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleUpdate('phone', e.target.value)}
                        className="w-full min-w-0 bg-transparent px-3.5 py-3.5 text-[#2E193B] text-sm outline-none font-medium placeholder:text-[#2E193B]/45"
                        placeholder="XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col w-full min-w-0">
                    <label
                      htmlFor="enrollment_age_group"
                      className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                    >
                      <Calendar size={14} className="text-[#853DA6]" /> Age Group *
                    </label>
                    <div className="relative w-full">
                      <select
                        required
                        id="enrollment_age_group"
                        name="ageGroup"
                        value={formData.ageGroup}
                        onChange={(e) => handleUpdate('ageGroup', e.target.value)}
                        className="w-full bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none appearance-none cursor-pointer pr-10 font-medium"
                      >
                        <option value="">Select age group...</option>
                        <option value="Kids (5–10 yrs)">Kids (5–10 yrs)</option>
                        <option value="Teens (11–17 yrs)">Teens (11–17 yrs)</option>
                        <option value="Adults (18+ yrs)">Adults (18+ yrs)</option>
                      </select>
                      <ChevronDown
                        size={18}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#2E193B]/60"
                      />
                    </div>
                  </div>
                </div>

                {/* Course */}
                <div className="flex flex-col w-full">
                  <label
                    htmlFor="enrollment_course"
                    className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                  >
                    <Palette size={14} className="text-[#853DA6]" /> Select Course *
                  </label>
                  <div className="relative w-full">
                    <select
                      required
                      id="enrollment_course"
                      className="w-full bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none appearance-none cursor-pointer pr-10 font-medium"
                      value={formData.course}
                      onChange={(e) => handleUpdate('course', e.target.value)}
                    >
                      <option value="">Choose your art course...</option>
                      {Object.keys(FEES_MAP).map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#2E193B]/60"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div className="flex flex-col w-full">
                  <span className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2">
                    <Clock size={14} className="text-[#853DA6]" /> Select Duration *
                  </span>
                  {formData.course && FEES_MAP[formData.course] ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full">
                      {Object.keys(FEES_MAP[formData.course]).map((dur) => {
                        const isSelected = formData.duration === dur;
                        return (
                          <label key={dur} className="cursor-pointer">
                            <input
                              type="radio"
                              name="duration"
                              value={dur}
                              className="sr-only"
                              onChange={() => handleUpdate('duration', dur)}
                              checked={isSelected}
                            />
                            <div
                              className={`w-full px-3.5 py-3 rounded-xl border text-center transition-all ${
                                isSelected
                                  ? 'border-[#853DA6] bg-[#F3EBF7] text-[#853DA6] shadow-sm'
                                  : 'border-[#C9A0DC]/50 bg-[#FAF7FC] text-[#2E193B] hover:border-[#853DA6]/50'
                              }`}
                            >
                              <span className="text-xs font-bold uppercase tracking-wider block truncate">
                                {dur}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="w-full py-3.5 text-center border border-dashed border-[#C9A0DC] rounded-xl bg-[#F3EBF7]/40">
                      <p className="text-xs text-[#2E193B]/65 italic">Please select a course first</p>
                    </div>
                  )}
                </div>

                {/* Preferred Mode */}
                <div className="flex flex-col w-full">
                  <span className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2">
                    <Sparkles size={14} className="text-[#853DA6]" /> Preferred Mode *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                    {['Online', 'Offline (Studio)'].map((mode) => {
                      const isSelected = formData.mode === mode;
                      return (
                        <label
                          key={mode}
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all border ${
                            isSelected
                              ? 'border-[#853DA6] bg-[#F3EBF7] shadow-sm'
                              : 'border-[#C9A0DC]/50 bg-[#FAF7FC] hover:border-[#853DA6]/50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="mode"
                            value={mode}
                            checked={isSelected}
                            onChange={() => handleUpdate('mode', mode)}
                            className="accent-[#853DA6] w-4 h-4 shrink-0"
                            required
                          />
                          <span className="font-bold text-[#2E193B] text-sm">{mode}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Fee Summary */}
                {totalFees > 0 && (
                  <div className="bg-[#F3EBF7] p-5 rounded-2xl border border-[#C9A0DC]/45 w-full">
                    <div className="flex justify-between items-center gap-4 pb-3 border-b border-[#C9A0DC]/35">
                      <div className="flex items-center gap-3 min-w-0">
                        <Palette size={20} className="text-[#853DA6] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#2E193B] truncate">{formData.course}</p>
                          <p className="text-xs text-[#2E193B]/70">{formData.duration}</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold font-serif text-[#853DA6] shrink-0">
                        ₹{totalFees}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs font-semibold text-[#2E193B]/80">
                      <span>✓ Personal Artist Mentorship</span>
                      <span>✓ Structured Curriculum</span>
                      <span>✓ Art Material Guidance</span>
                    </div>
                  </div>
                )}

                <button type="submit" className="btn-primary w-full !rounded-xl !py-3.5 mt-1">
                  <span>Submit Enrollment Application</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 bg-[#F3EBF7] p-6 sm:p-8 rounded-3xl border border-[#C9A0DC]/40 shadow-[var(--shadow-card)] relative flex flex-col gap-6 lg:sticky lg:top-28 w-full">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#853DA6]">
                  RSA Tiruppur
                </span>
              </div>

              <div className="w-full max-w-[260px] mx-auto aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white shadow-sm bg-white">
                <img
                  src={getAsset('poster_regular.jpg')}
                  alt="Drawing Class Session"
                  width={399}
                  height={501}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-serif text-[#853DA6] mb-2">
                  Start Your Art Journey
                </h2>
                <p className="text-sm text-[#2E193B]/80 leading-relaxed">
                  Join Tiruppur's fine arts institute. Our courses are structured to build skills from fundamental shapes to professional portrait creations.
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#C9A0DC]/35 pt-5">
                {[
                  'Structured Multi-Level Curriculum',
                  'Personal 1-on-1 Artist Mentorship',
                  'Practice Material & Kit Guidance',
                  'Flexible Weekday & Weekend Batches',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#853DA6] shrink-0">
                      <Star size={10} fill="currentColor" />
                    </span>
                    <span className="text-xs font-semibold text-[#2E193B]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
