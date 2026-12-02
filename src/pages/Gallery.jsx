import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Maximize2 } from 'lucide-react';
import { getAsset } from '../utils/assets';
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '../data/schoolData';
import { SectionReveal } from '../components/MotionPrimitives';
import { LightboxModal } from '../components/LightboxModal';

export const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeFilter === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.cat === activeFilter);

  return (
    <div className="bg-[#FAF7FC] min-h-screen page-shell">
      <Helmet>
        <title>Art Gallery – Pencil Portraits, Paintings &amp; Studio Works | Rivya School of Arts</title>
        <meta
          name="description"
          content="Browse the art gallery of Rivya School of Arts in Tiruppur featuring hyper-realistic pencil portraits, charcoal couple art, acrylic & canvas paintings, custom commissions, and studio sessions."
        />
        <meta
          name="keywords"
          content="art gallery Tiruppur, pencil portrait gallery, charcoal couple portrait, acrylic canvas painting, student artworks Tiruppur, portrait artist Tiruppur, Rivya School of Arts gallery, fine art works Tamil Nadu"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/gallery" />
        <meta property="og:title" content="Art Gallery | Rivya School of Arts, Tiruppur" />
        <meta property="og:description" content="Explore hyper-realistic pencil portraits, charcoal art, acrylic paintings, and studio sessions from Rivya School of Arts." />
        <meta property="og:url" content="https://rivyaschoolofarts.com/gallery" />
        <meta name="twitter:title" content="Art Gallery | Rivya School of Arts, Tiruppur" />
        <meta name="twitter:description" content="Pencil portraits, oil & acrylic paintings, and custom commissions from Rivya School of Arts." />
      </Helmet>

      <section className="container section-space">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <p className="eyebrow mb-3">Visual Portfolio</p>
          <h1 className="heading-page mb-4 text-[#853DA6]">Our Gallery</h1>
          <p className="text-sm sm:text-base md:text-lg text-[#2E193B]/80">
            Explore our collection of commissioned works, studio sessions, and fine art creations.
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 mb-12"
          role="group"
          aria-label="Filter gallery by category"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-[#853DA6] text-white shadow-sm'
                    : 'bg-[#F3EBF7] text-[#2E193B] hover:bg-[#C9A0DC]/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredImages.map((img, i) => (
            <SectionReveal key={img.src} delay={i * 0.04} className="h-full">
              <button
                type="button"
                onClick={() => setSelectedImage(img)}
                className="w-full h-full text-left editorial-card overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] w-full bg-[#331547] p-5 flex items-center justify-center overflow-hidden">
                  <img
                    src={getAsset(img.src)}
                    alt={img.title}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 size={15} />
                  </span>
                </div>
                <div className="p-5 flex items-center justify-between gap-3 w-full">
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-[#853DA6] mb-1">
                      {img.cat}
                    </span>
                    <h2 className="text-base sm:text-lg font-serif text-[#2E193B] truncate">
                      {img.title}
                    </h2>
                  </div>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>

        <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
      </section>
    </div>
  );
};
