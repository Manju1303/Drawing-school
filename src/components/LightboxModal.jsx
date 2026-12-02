import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { getAsset } from '../utils/assets';

export const LightboxModal = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title || 'Artwork preview'}
      className="fixed inset-0 z-[2000] bg-[#362436]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close artwork preview"
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-[#9B1843] flex items-center justify-center border border-white/20 transition-colors"
      >
        <X size={21} />
      </button>
      <div
        className="relative max-w-3xl w-full max-h-[90vh] overflow-hidden rounded-3xl border border-[#C49A55]/40 shadow-2xl bg-[#FFFBF7] flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#362436] flex items-center justify-center p-5 sm:p-8 overflow-hidden">
          <img
            src={getAsset(image.fallback || image.src)}
            alt={image.title || 'Artwork'}
            width={image.width}
            height={image.height}
            className="max-w-full max-h-[58vh] w-auto h-auto object-contain rounded-xl shadow-lg"
          />
        </div>
        <div className="w-full p-5 sm:p-6 bg-[#FFFBF7] border-t border-[#B7A1CC]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#C49A55] mb-1">
              {image.cat}
            </span>
            <h3 className="text-lg sm:text-xl font-serif text-[#493449] font-bold">
              {image.title || 'Artwork'}
            </h3>
          </div>
          <Link to="/commission" onClick={onClose} className="btn-primary shrink-0">
            Commission Similar Art <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};
