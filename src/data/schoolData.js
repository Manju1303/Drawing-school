import { HERO_MEDIA } from '../utils/assets';

export const NAV_LINKS = [
  { name: 'About', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Commission', path: '/commission' },
  { name: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    ...HERO_MEDIA[0],
    tag: 'Studio Classes',
    title: 'Oil & Canvas Painting',
    desc: 'Guided studio mentorship by lead artist Thrinethraa D S.',
  },
  {
    ...HERO_MEDIA[1],
    tag: 'Portrait Mastery',
    title: 'Hyper-Realistic Pencil Art',
    desc: 'Fine shading, portraiture, and custom commissions.',
  },
  {
    ...HERO_MEDIA[2],
    tag: 'Traditional & Modern',
    title: 'Mandala & Decorative Craft',
    desc: 'Intricate patterns, glass painting, and traditional folk styles.',
  },
];

export const WHY_RIVYA = [
  {
    iconKey: 'award',
    title: 'MSME Govt. Registered',
    desc: 'Officially registered fine arts institute under the Ministry of MSME issuing recognized completion certificates.',
  },
  {
    iconKey: 'brush',
    title: 'Personal Mentorship',
    desc: 'Hands-on artistic guidance by lead artist Thrinethraa D S tailored to every student’s skill level.',
  },
  {
    iconKey: 'clock',
    title: 'Studio & Live Online',
    desc: 'Evening weekday and weekend batches in Perumanallur, plus interactive live online classes.',
  },
  {
    iconKey: 'users',
    title: 'All Age Groups (5+)',
    desc: 'Welcoming young beginners, teenagers, hobbyists, and adults across foundational and advanced tracks.',
  },
];

export const FEATURED_PROGRAMMES = [
  {
    title: 'Basic Drawing & Portraits',
    desc: 'Foundational sketching, shading, perspective, and hyper-realistic pencil & charcoal portraiture.',
    image: '/optimized/hero_slide_2-480.webp',
    fallback: '/hero_slide_2.jpg',
    width: 480,
    height: 480,
    link: '/courses',
  },
  {
    title: 'Oil, Acrylic & Canvas Painting',
    desc: 'Color theory, brushwork, texture, and expressive painting across oil, acrylic, and watercolor.',
    image: '/painting_justice.jpg',
    fallback: '/painting_justice.jpg',
    width: 444,
    height: 450,
    link: '/courses',
  },
  {
    title: 'Traditional & Craft Arts',
    desc: 'Intricate Mandala geometry, glass painting, pot decoration, mural design, and Mehandi patterns.',
    image: '/optimized/hero_slide_3-480.webp',
    fallback: '/hero_slide_3.jpg',
    width: 480,
    height: 480,
    link: '/courses',
  },
  {
    title: 'MSME Certificate Tracks',
    desc: 'Structured 3-Month Basic, 6-Month Intermediate, and 1-Year Advance Government-certified programmes.',
    image: '/optimized/group_students.webp',
    fallback: '/group_students.jpg',
    width: 739,
    height: 415,
    link: '/join',
  },
];

export const COURSES_LIST = [
  { name: 'Basic Drawing & Sketching', duration: '1–3 Months', level: 'Beginner', iconKey: 'palette', desc: 'Learn fundamentals of drawing and sketching from scratch.', price: '₹1,000/mo', isCert: false },
  { name: 'Mandala Art', duration: '1 Month', level: 'Intermediate', iconKey: 'sparkles', desc: 'Master the intricate patterns and geometric symmetry of Mandala.', price: '₹1,200/mo', isCert: false },
  { name: 'Glass Painting', duration: '1 Month', level: 'All Ages', iconKey: 'info', desc: 'Vibrant techniques for painting on glass surfaces.', price: '₹1,000/mo', isCert: false },
  { name: 'Pot Painting', duration: '1 Month', level: 'Creative', iconKey: 'palette', desc: 'Traditional and modern pot decoration techniques.', price: '₹1,000/mo', isCert: false },
  { name: 'Handwriting Improvement', duration: '1–2 Months', level: 'Kids/Adults', iconKey: 'users', desc: 'Improve your handwriting and calligraphy skills.', price: 'From ₹800', isCert: false },
  { name: 'Mehandi Design', duration: '1 Month', level: 'Specialized', iconKey: 'palette', desc: 'Learn traditional and modern Henna/Mehandi patterns.', price: '₹1,500/mo', isCert: false },
  { name: 'Advanced Painting (Oil/Acrylic)', duration: '3+ Months', level: 'Advanced', iconKey: 'palette', desc: 'Professional techniques in oil and acrylic mediums.', price: '₹1,000/mo', isCert: false },
  { name: 'Portrait Art (Pencil/Charcoal)', duration: '2–4 Months', level: 'Semi-Pro', iconKey: 'users', desc: 'Master hyper-realistic portraiture with pencil and charcoal.', price: '₹1,000/mo', isCert: false },
  { name: 'Mural Design', duration: '2 Months', level: 'Expert', iconKey: 'palette', desc: 'Learn to create large-scale artworks on walls and interiors.', price: '₹1,000/mo', isCert: false },
  { name: 'Certificate Course (Basic)', duration: '3 Months', level: 'Govt. Certified', iconKey: 'star', desc: 'Covers Glass Painting, Pot Painting, Basic Sketching, Water Color & Fabric Painting.', price: '₹5,000 total', isCert: true },
  { name: 'Certificate Course (Intermediate)', duration: '6 Months', level: 'Govt. Certified', iconKey: 'star', desc: 'Includes all Basic courses plus Illustration, Pen Drawing, and more advanced techniques.', price: '₹10,000 total', isCert: true },
  { name: 'Certificate Course (Advance)', duration: '1 Year', level: 'Govt. Certified', iconKey: 'star', desc: 'Complete mastery including Portraits, Oil Painting, and Mural Painting.', price: '₹15,000 total', isCert: true },
  { name: 'Spoken English Class', duration: '2–3 Months', level: 'All Ages', iconKey: 'users', desc: 'Gain confidence and fluency with our comprehensive spoken English training.', price: 'From ₹1,000', isCert: false },
];

export const GALLERY_IMAGES = [
  { src: 'portrait_women.jpg', cat: 'Pencil', title: 'Hyper-Realistic Pencil Portrait', width: 201, height: 251 },
  { src: 'painting_justice.jpg', cat: 'Artistic', title: 'Acrylic & Canvas Painting', width: 444, height: 450 },
  { src: 'portrait_couple.jpg', cat: 'Portrait', title: 'Charcoal Couple Artwork', width: 269, height: 188 },
  { src: 'commission_delivery.jpg', cat: 'Commissions', title: 'Custom Painting Order Delivery', width: 201, height: 251 },
  { src: 'optimized/group_students.webp', fallback: 'group_students.jpg', cat: 'Studio', title: 'RSA Studio Student Class Session', width: 739, height: 415 },
  { src: 'founder.jpg', cat: 'Artist', title: 'Lead Artist & Founder Thrinethraa D S', width: 495, height: 619 },
];

export const GALLERY_CATEGORIES = ['All', 'Pencil', 'Portrait', 'Artistic', 'Commissions', 'Studio', 'Artist'];

export const FAQS = [
  {
    q: 'Are certificates government MSME recognized?',
    a: 'Yes! Rivya School of Arts is an officially MSME registered institute. Upon successful completion of any Certificate course (Basic, Intermediate, or Advanced), students receive an official MSME-approved certificate.',
  },
  {
    q: 'Are art kits and practice materials provided in class?',
    a: 'Yes! For studio offline batches, practice materials and guidance are provided. Complete art kit guidance is provided for all students.',
  },
  {
    q: 'What age groups can join the classes?',
    a: 'We welcome all age groups starting from 5+ years kids, teenagers, working adults, to senior citizens. Batches are customized according to skill levels.',
  },
  {
    q: 'What are the class timings & weekend schedules?',
    a: 'Regular Monday to Saturday batches run from 6:00 PM to 9:00 PM. Sunday special batches run in the morning (10:00 AM - 1:00 PM) and evening (5:00 PM - 7:00 PM).',
  },
  {
    q: 'How do online classes work for students outside Tiruppur?',
    a: 'Online sessions are conducted live via video calls with step-by-step camera close-ups, personalized feedback on assignments, and continuous mentor support.',
  },
];

export const FEES_MAP = {
  'Non-Certificate Courses': { Monthly: 1000 },
  'Certificate Course (Basic)': { '3 Months': 5000 },
  'Certificate Course (Intermediate)': { '6 Months': 10000 },
  'Certificate Course (Advance)': { '1 Year': 15000 },
  'Spoken English Class': { '1 Month': 1000, '2 Months': 1800, '3 Months': 2500 },
  'Mandala Art': { '1 Month': 1200 },
  'Pot Painting Only': { '1 Month': 1000 },
  'Handwriting Improvement': { '1 Month': 800, '2 Months': 1500 },
  'Mehandi Design': { '1 Month': 1500 },
};
