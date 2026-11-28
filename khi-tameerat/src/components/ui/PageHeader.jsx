import { Link } from 'react-router-dom';
import { LuChevronRight } from 'react-icons/lu';

/**
 * Inner-page hero: compact image banner with breadcrumb, eyebrow, title and lead.
 */
function PageHeader({ image, eyebrow, title, lead, crumbs = [] }) {
  return (
    <section className="relative isolate overflow-hidden bg-night">
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/20" />

      <div className="container-site flex min-h-[340px] flex-col justify-end pb-14 pt-32 md:min-h-[420px] md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c} className="flex items-center gap-1.5">
                <LuChevronRight className="h-3.5 w-3.5" />
                <span>{c}</span>
              </li>
            ))}
            <li className="flex items-center gap-1.5">
              <LuChevronRight className="h-3.5 w-3.5" />
              <span className="text-white">{title}</span>
            </li>
          </ol>
        </nav>

        {eyebrow && <p className="eyebrow !text-brand-lime">{eyebrow}</p>}
        <h1 className="heading-xl mt-4 max-w-3xl animate-fade-up !text-white">
          {title}
        </h1>
        {lead && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHeader;
