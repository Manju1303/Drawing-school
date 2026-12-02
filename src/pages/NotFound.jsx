import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';

export const NotFound = () => (
  <div className="bg-[#FAF7FC] min-h-screen page-shell flex items-center">
    <Helmet>
      <title>Page Not Found – Rivya School of Arts</title>
      <meta name="robots" content="noindex, follow" />
    </Helmet>
    <section className="container section-space text-center max-w-xl mx-auto">
      <p className="eyebrow mb-3">404 Error</p>
      <h1 className="heading-page text-[#853DA6] mb-4">Page Not Found</h1>
      <p className="text-base text-[#2E193B]/80 mb-8 leading-relaxed">
        Oops! This page took a wrong turn. Let's get you back to your canvas.
      </p>
      <Link to="/" className="btn-primary">
        <ArrowLeft size={15} /> Back to Home
      </Link>
    </section>
  </div>
);
