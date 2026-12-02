import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ScrollProgress } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Home } from './pages/Home';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Courses = lazy(() => import('./pages/Courses').then((m) => ({ default: m.Courses })));
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })));
const Commission = lazy(() => import('./pages/Commission').then((m) => ({ default: m.Commission })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const JoinNow = lazy(() => import('./pages/JoinNow').then((m) => ({ default: m.JoinNow })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const PageLoader = () => (
  <div className="min-h-[60vh] bg-[#FFFBF7] flex items-center justify-center pt-24">
    <div className="w-8 h-8 rounded-full border-2 border-[#B7A1CC] border-t-[#9B1843] animate-spin" />
  </div>
);

export default function App() {
  return (
    <HelmetProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <ScrollProgress />
        <Navbar />
        <main>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/commission" element={<Commission />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/join" element={<JoinNow />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </Router>
    </HelmetProvider>
  );
}
