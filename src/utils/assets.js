// Asset helper with resilient BASE_URL fallback
export const getAsset = (name) => {
  const cleanName = name.replace(/^\//, '');
  const base = import.meta.env.BASE_URL || '/';
  if (base === '/' || !base) {
    return `/${cleanName}`;
  }
  return `${base.replace(/\/$/, '')}/${cleanName}`;
};

export const HERO_MEDIA = [
  {
    src: '/hero_slide_1.jpg',
    webp480: '/optimized/hero_slide_1-480.webp',
    webp900: '/optimized/hero_slide_1-900.webp',
    width: 900,
    height: 900,
  },
  {
    src: '/hero_slide_2.jpg',
    webp480: '/optimized/hero_slide_2-480.webp',
    webp900: '/optimized/hero_slide_2-900.webp',
    width: 900,
    height: 900,
  },
  {
    src: '/hero_slide_3.jpg',
    webp480: '/optimized/hero_slide_3-480.webp',
    webp900: '/optimized/hero_slide_3-900.webp',
    width: 900,
    height: 900,
  },
];
