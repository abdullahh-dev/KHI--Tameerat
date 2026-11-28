import { useEffect, useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';
import img1 from '../../assets/images/gallery/1.jpeg';
import img2 from '../../assets/images/gallery/2.jpeg';
import img3 from '../../assets/images/gallery/3.jpeg';
import img4 from '../../assets/images/gallery/4.jpeg';
import img5 from '../../assets/images/gallery/5.jpeg';
import img6 from '../../assets/images/gallery/6.jpeg';
import img7 from '../../assets/images/gallery/7.jpeg';
import SectionHeading from '../../components/ui/SectionHeading';

const images = [img1, img2, img3, img4, img5, img6, img7];

// Bento layout spans for a 4-column grid (7 tiles)
const spans = [
  'md:col-span-2 md:row-span-2',
  '',
  '',
  'md:row-span-2',
  '',
  'md:col-span-2',
  '',
];

function GallerySection() {
  const [active, setActive] = useState(null);
  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft')
        setActive((i) => (i - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <section className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow="Gallery"
          title="A look at our work on site"
          lead="Snapshots from recent construction and renovation projects."
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime ${spans[i]}`}
              aria-label={`Open gallery image ${i + 1}`}>
              <img
                src={src}
                alt={`Project photo ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-night/0 transition-colors group-hover:bg-night/20" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}>
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setActive(null)}>
            <LuX className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous"
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => (i - 1 + images.length) % images.length);
            }}>
            <LuChevronLeft className="h-5 w-5" />
          </button>
          <img
            src={images[active]}
            alt={`Project photo ${active + 1}`}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Next"
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => (i + 1) % images.length);
            }}>
            <LuChevronRight className="h-5 w-5" />
          </button>
          <p className="absolute bottom-6 text-sm text-white/60">
            {active + 1} / {images.length}
          </p>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
