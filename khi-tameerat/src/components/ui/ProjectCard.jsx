import { useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuMapPin } from 'react-icons/lu';

/**
 * Project card with a small built-in image slider (no external carousel lib).
 */
function ProjectCard({ project }) {
  const { title, location, description, images } = project;
  const [index, setIndex] = useState(0);
  const count = images.length;

  const go = (dir) => (e) => {
    e.preventDefault();
    setIndex((i) => (i + dir + count) % count);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 dark:hover:border-ink/20">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${title} — image ${i + 1}`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {count > 1 && (
          <>
            <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
              <button
                type="button"
                onClick={go(-1)}
                aria-label="Previous image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-night shadow-sm backdrop-blur hover:bg-white">
                <LuChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={go(1)}
                aria-label="Next image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-night shadow-sm backdrop-blur hover:bg-white">
                <LuChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((src, i) => (
                <span
                  key={src}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
            <span className="absolute right-3 top-3 rounded-full bg-night/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {location && (
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
            <LuMapPin className="h-3.5 w-3.5" />
            {location}
          </p>
        )}
        <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
      </div>
    </article>
  );
}

export default ProjectCard;
