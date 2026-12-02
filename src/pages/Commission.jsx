import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Palette,
  Sparkles,
  User,
  Phone,
  Mail,
  MessageSquare,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { getAsset } from '../utils/assets';
import { SectionReveal } from '../components/MotionPrimitives';

const GALLERY_PREVIEWS = {
  'Hyper-Realistic Pencil Portrait': 'portrait_women.jpg',
  'Acrylic & Canvas Painting': 'painting_justice.jpg',
  'Charcoal Couple Artwork': 'portrait_couple.jpg',
};

export const Commission = () => {
  const [refImage, setRefImage] = useState(null);
  const [refPreview, setRefPreview] = useState(null);
  const [commSubmitted, setCommSubmitted] = useState(false);
  const [commLoading, setCommLoading] = useState(false);
  const [orderType, setOrderType] = useState('commission');
  const [selectedGalleryArt, setSelectedGalleryArt] = useState('');

  useEffect(() => {
    return () => {
      if (refPreview) URL.revokeObjectURL(refPreview);
    };
  }, [refPreview]);

  const handleRefImage = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (refPreview) URL.revokeObjectURL(refPreview);
      setRefImage(file);
      setRefPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-[#FAF7FC] min-h-screen page-shell">
      <Helmet>
        <title>Order Custom Portrait &amp; Hand-Painted Artwork in Tiruppur | Rivya School of Arts</title>
        <meta
          name="description"
          content="Order custom hand-drawn pencil portraits, charcoal couple sketches, oil & acrylic paintings, wedding gift portraits, and wall murals from Rivya School of Arts, Tiruppur. Delivered across India."
        />
        <meta
          name="keywords"
          content="custom portrait Tiruppur, order pencil portrait online, handmade portrait gift, couple portrait drawing, wedding gift painting, oil painting commission India, charcoal portrait artist Tiruppur, wall mural artist Tiruppur, buy custom painting online, Rivya School of Arts commission"
        />
        <link rel="canonical" href="https://rivyaschoolofarts.com/commission" />
        <meta property="og:title" content="Order Custom Portrait &amp; Painting | Rivya School of Arts" />
        <meta property="og:description" content="Commission custom pencil portraits, oil paintings, couple artworks, and wall murals crafted by Thrinethraa D S. Delivered across Tamil Nadu & India." />
        <meta property="og:url" content="https://rivyaschoolofarts.com/commission" />
        <meta name="twitter:title" content="Order Custom Portrait &amp; Painting | Rivya School of Arts" />
        <meta name="twitter:description" content="Handcrafted pencil, charcoal, and oil portrait commissions delivered across India." />
      </Helmet>

      <section className="container section-space">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 min-w-0">
            <SectionReveal>
              <p className="eyebrow mb-3">Custom Orders</p>
              <h1 className="heading-page mb-5 text-[#853DA6]">
                Bring Your <span className="italic font-normal text-[#2E193B]">Vision</span> To Life.
              </h1>
              <p className="text-base sm:text-lg text-[#2E193B]/80 mb-8 leading-relaxed">
                Looking for a personalized gift or a bespoke wall painting? We accept commissions for handcrafted custom artworks tailored to your preferences.
              </p>

              <div className="bg-[#F3EBF7] rounded-3xl p-5 border border-[#C9A0DC]/40 mb-6 flex flex-col sm:flex-row items-center gap-5">
                <div className="w-40 aspect-[4/5] rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm border border-white">
                  <img
                    src={getAsset('commission_delivery.jpg')}
                    alt="Commission Delivery"
                    width={201}
                    height={251}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#853DA6] mb-1.5">
                    Delivered Safely
                  </span>
                  <h2 className="text-lg font-serif text-[#2E193B] mb-2">
                    Handcrafted &amp; Framed
                  </h2>
                  <p className="text-sm text-[#2E193B]/75 leading-relaxed mb-3">
                    Carefully packaged and shipped across Tamil Nadu &amp; India with framing options.
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#853DA6]">
                    <CheckCircle2 size={14} /> 100% Hand-Drawn Original Art
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="editorial-card p-6">
                  <h3 className="font-bold text-lg text-[#2E193B] mb-1.5 font-serif">Portrait Art</h3>
                  <p className="text-sm text-[#2E193B]/75 leading-relaxed">
                    Realistic oil or pencil portraits that capture more than just a likeness.
                  </p>
                </div>
                <div className="editorial-card p-6">
                  <h3 className="font-bold text-lg text-[#2E193B] mb-1.5 font-serif">Wall Murals</h3>
                  <p className="text-sm text-[#2E193B]/75 leading-relaxed">
                    Transform your living spaces with bespoke, hand-painted wall murals.
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/919566951629?text=Hi%21%20I%20want%20to%20order%20a%20custom%20painting%20from%20Rivya%20School%20of%20Arts."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#2E193B] hover:bg-[#331547] text-[#FAF7FC] px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-md border border-[#C9A0DC]/40 group"
              >
                <div className="min-w-0">
                  <div className="text-[10px] tracking-widest uppercase text-[#C9A0DC]">Prefer WhatsApp?</div>
                  <div className="truncate">Order Directly via WhatsApp</div>
                </div>
                <ArrowRight size={18} className="ml-auto shrink-0 text-[#C9A0DC] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </SectionReveal>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#C9A0DC]/40 shadow-[var(--shadow-card)] w-full">
              {commSubmitted ? (
                <div className="text-center py-8 sm:py-10">
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#853DA6] mb-3">Order Received!</h2>
                  <p className="text-[#2E193B]/80 text-sm sm:text-base mb-6 max-w-md mx-auto">
                    Thank you! We'll call you within 24 hours to discuss your artwork.
                  </p>
                  <div className="bg-[#F3EBF7] rounded-2xl p-5 text-sm text-[#2E193B] text-left mb-6 border border-[#C9A0DC]/40 max-w-md mx-auto">
                    <p className="font-bold text-[#853DA6] mb-2">What happens next?</p>
                    <ol className="list-decimal list-inside space-y-1.5">
                      <li>We call you to confirm the artwork details</li>
                      <li>You pay a 50% advance to start</li>
                      <li>We create and deliver within the agreed timeline</li>
                    </ol>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCommSubmitted(false)}
                    className="btn-secondary"
                  >
                    Place Another Order
                  </button>
                </div>
              ) : (
                <>
                  <div className="border-b border-[#C9A0DC]/30 pb-4 mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#2E193B] font-serif">
                      Custom Order Request
                    </h2>
                    <p className="text-xs sm:text-sm text-[#2E193B]/70 mt-1">
                      Select your artwork type and specify your custom requirements.
                    </p>
                  </div>

                  <form
                    className="flex flex-col gap-5 w-full"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setCommLoading(true);
                      const form = e.target;
                      const data = new FormData(form);

                      const artworkType =
                        orderType === 'commission' ? data.get('artwork_type') : selectedGalleryArt;

                      const name = data.get('from_name');
                      const phone = data.get('phone');
                      const reqs = data.get('message') || 'None';

                      data.append(
                        '_subject',
                        `New Painting Order (${
                          orderType === 'commission' ? 'Custom Commission' : 'Gallery Artwork'
                        }) - Rivya School of Arts`
                      );
                      data.append('_replyto', 'rivyaartsschool17@gmail.com');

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

                      const message = `Hello Rivya School of Arts! I want to place an order:
• Order Type: ${orderType === 'commission' ? 'Custom Commission Works' : 'Order Gallery Artwork'}
• Artwork / Category: ${artworkType}
• Name: ${name}
• Phone: +91 ${phone}
• Requirements: ${reqs}`;

                      const whatsappUrl = `https://wa.me/919566951629?text=${encodeURIComponent(message)}`;

                      setCommSubmitted(true);
                      setCommLoading(false);
                      form.reset();
                      if (refPreview) URL.revokeObjectURL(refPreview);
                      setRefPreview(null);
                      setRefImage(null);
                      setSelectedGalleryArt('');

                      setTimeout(() => {
                        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                      }, 800);
                    }}
                  >
                    <input
                      type="hidden"
                      name="order_type"
                      value={
                        orderType === 'commission'
                          ? 'Custom Commission Works'
                          : 'Order Existing Gallery Painting'
                      }
                    />

                    {/* Select Service Type */}
                    <div className="flex flex-col w-full">
                      <span className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2">
                        <Palette size={14} className="text-[#853DA6]" /> Select Service Type *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                        <button
                          type="button"
                          aria-pressed={orderType === 'commission'}
                          onClick={() => setOrderType('commission')}
                          className={`flex flex-col items-center justify-center text-center px-4 py-3.5 rounded-xl border transition-all ${
                            orderType === 'commission'
                              ? 'border-[#853DA6] bg-[#F3EBF7] shadow-sm'
                              : 'border-[#C9A0DC]/40 bg-[#FAF7FC] hover:border-[#853DA6]/50'
                          }`}
                        >
                          <span className="font-bold text-[#2E193B] text-sm">Commission Custom Painting</span>
                          <span className="text-[10px] font-bold uppercase text-[#853DA6] mt-0.5">
                            From photo reference
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-pressed={orderType === 'gallery'}
                          onClick={() => setOrderType('gallery')}
                          className={`flex flex-col items-center justify-center text-center px-4 py-3.5 rounded-xl border transition-all ${
                            orderType === 'gallery'
                              ? 'border-[#853DA6] bg-[#F3EBF7] shadow-sm'
                              : 'border-[#C9A0DC]/40 bg-[#FAF7FC] hover:border-[#853DA6]/50'
                          }`}
                        >
                          <span className="font-bold text-[#2E193B] text-sm">Order Gallery Artwork</span>
                          <span className="text-[10px] font-bold uppercase text-[#853DA6] mt-0.5">
                            Existing gallery paintings
                          </span>
                        </button>
                      </div>
                    </div>

                    {orderType === 'commission' ? (
                      <div className="flex flex-col w-full">
                        <label
                          htmlFor="artwork_type"
                          className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                        >
                          <Sparkles size={14} className="text-[#853DA6]" /> Artwork Category *
                        </label>
                        <div className="relative w-full">
                          <select
                            name="artwork_type"
                            id="artwork_type"
                            className="w-full bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none appearance-none cursor-pointer pr-10 font-medium"
                          >
                            <option>Fine Art Portrait (Oil/Acrylic)</option>
                            <option>Sketch Portrait (Pencil/Charcoal)</option>
                            <option>Wall Mural Project</option>
                            <option>Modern Abstract Canvas</option>
                            <option>Wedding Pair Painting</option>
                            <option>Custom Gift Collection</option>
                          </select>
                          <ChevronDown
                            size={18}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#2E193B]/60"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col w-full">
                        <label
                          htmlFor="gallery_artwork_type"
                          className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                        >
                          <Sparkles size={14} className="text-[#853DA6]" /> Select Gallery Artwork *
                        </label>
                        <div className="relative w-full">
                          <select
                            required
                            id="gallery_artwork_type"
                            name="artwork_type"
                            value={selectedGalleryArt}
                            onChange={(e) => setSelectedGalleryArt(e.target.value)}
                            className="w-full bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none appearance-none cursor-pointer pr-10 font-medium"
                          >
                            <option value="">Choose a gallery masterpiece...</option>
                            <option value="Hyper-Realistic Pencil Portrait">
                              Hyper-Realistic Pencil Portrait (Pencil Art)
                            </option>
                            <option value="Acrylic & Canvas Painting">
                              Acrylic &amp; Canvas Painting (Artistic Painting)
                            </option>
                            <option value="Charcoal Couple Artwork">
                              Charcoal Couple Artwork (Pencil/Charcoal)
                            </option>
                          </select>
                          <ChevronDown
                            size={18}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#2E193B]/60"
                          />
                        </div>
                      </div>
                    )}

                    {/* Your Name */}
                    <div className="flex flex-col w-full">
                      <label
                        htmlFor="comm_name"
                        className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                      >
                        <User size={14} className="text-[#853DA6]" /> Your Name *
                      </label>
                      <input
                        id="comm_name"
                        name="from_name"
                        required
                        type="text"
                        className="w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none font-medium placeholder:text-[#2E193B]/45"
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                      <div className="flex flex-col w-full min-w-0">
                        <label
                          htmlFor="comm_phone"
                          className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                        >
                          <Phone size={14} className="text-[#853DA6]" /> Phone Number *
                        </label>
                        <div className="flex w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 rounded-xl overflow-hidden focus-within:border-[#853DA6] focus-within:bg-white transition-colors">
                          <span className="bg-[#F3EBF7] border-r border-[#C9A0DC]/40 px-3 py-3.5 text-[#2E193B] text-sm font-bold flex items-center select-none shrink-0">
                            +91
                          </span>
                          <input
                            id="comm_phone"
                            name="phone"
                            required
                            type="tel"
                            className="w-full min-w-0 bg-transparent px-3.5 py-3.5 text-[#2E193B] text-sm outline-none font-medium placeholder:text-[#2E193B]/45"
                            placeholder="XXXXX XXXXX"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col w-full min-w-0">
                        <label
                          htmlFor="comm_email"
                          className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                        >
                          <Mail size={14} className="text-[#853DA6]" /> Email Address
                        </label>
                        <input
                          id="comm_email"
                          name="email"
                          type="email"
                          className="w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none font-medium placeholder:text-[#2E193B]/45"
                          placeholder="Your email for confirmation"
                        />
                      </div>
                    </div>

                    {/* Vision & Requirements */}
                    <div className="flex flex-col w-full">
                      <label
                        htmlFor="comm_message"
                        className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2"
                      >
                        <MessageSquare size={14} className="text-[#853DA6]" /> Vision &amp; Requirements
                      </label>
                      <textarea
                        id="comm_message"
                        name="message"
                        className="w-full min-w-0 bg-[#FAF7FC] border border-[#C9A0DC]/50 focus:border-[#853DA6] focus:bg-white text-[#2E193B] rounded-xl px-4 py-3.5 text-sm transition-colors outline-none h-28 resize-none font-medium placeholder:text-[#2E193B]/45"
                        placeholder="Describe size (e.g. 12x18 inches), medium (oil/pencil), and timeline..."
                      />
                    </div>

                    {orderType === 'commission' ? (
                      <div className="flex flex-col w-full">
                        <span className="flex items-center gap-2 text-xs font-bold text-[#2E193B] uppercase tracking-wider mb-2">
                          <Sparkles size={14} className="text-[#853DA6]" /> Reference Image (Optional)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch bg-[#F3EBF7]/60 p-4 rounded-2xl border border-[#C9A0DC]/40">
                          <label
                            className={`flex flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed cursor-pointer transition-colors p-4 w-full min-w-0 ${
                              refPreview
                                ? 'border-[#853DA6] bg-white'
                                : 'border-[#C9A0DC] bg-white hover:border-[#853DA6]'
                            }`}
                          >
                            <input
                              name="reference_image"
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={handleRefImage}
                            />
                            {refPreview ? (
                              <div className="w-full text-center">
                                <img
                                  src={refPreview}
                                  alt="Reference preview"
                                  className="w-full max-h-24 object-contain rounded-lg mx-auto"
                                />
                                <p className="text-[11px] text-[#853DA6] font-bold mt-2 truncate">
                                  {refImage?.name}
                                </p>
                              </div>
                            ) : (
                              <>
                                <div className="w-9 h-9 bg-[#F3EBF7] rounded-lg flex items-center justify-center text-[#853DA6]">
                                  <Sparkles size={16} />
                                </div>
                                <p className="font-bold text-[#2E193B] text-xs text-center">
                                  Click to upload photo
                                </p>
                              </>
                            )}
                          </label>
                          <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-[#C9A0DC]/30 text-center">
                            <span className="text-[10px] font-bold text-[#853DA6] uppercase tracking-wider mb-2">
                              Example Finished Art
                            </span>
                            <img
                              src={getAsset('portrait_women.jpg')}
                              alt="Sample custom art"
                              width={201}
                              height={251}
                              className="w-20 aspect-[4/5] object-cover rounded-lg border border-[#C9A0DC]/25"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      selectedGalleryArt &&
                      GALLERY_PREVIEWS[selectedGalleryArt] && (
                        <div className="p-4 rounded-2xl bg-[#F3EBF7] border border-[#C9A0DC]/40 flex flex-col items-center gap-2">
                          <p className="text-[10px] font-bold text-[#853DA6] uppercase tracking-widest">
                            Selected Masterpiece Preview
                          </p>
                          <img
                            src={getAsset(GALLERY_PREVIEWS[selectedGalleryArt])}
                            alt={selectedGalleryArt}
                            className="max-h-44 rounded-xl object-contain border-2 border-white shadow-sm"
                          />
                          <span className="text-xs font-bold text-[#2E193B]">{selectedGalleryArt}</span>
                        </div>
                      )
                    )}

                    <button
                      type="submit"
                      disabled={commLoading}
                      className="btn-primary w-full !rounded-xl !py-3.5 mt-1 disabled:opacity-60"
                    >
                      <span>{commLoading ? 'Sending...' : 'Submit Custom Order Request'}</span>
                      <ArrowRight size={15} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
