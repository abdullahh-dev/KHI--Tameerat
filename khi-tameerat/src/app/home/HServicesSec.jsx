import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import { services } from '../../data/site';
import SectionHeading from '../components/SectionHeading';

function HServicesSec() {
  return (
    <section id="services" className="section scroll-mt-20">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Complete building services under one roof"
          />
          <p className="max-w-sm text-ink-soft">
            One accountable team for planning, costing and delivery — so nothing
            gets lost between contractors.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to={`/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
              <div className="aspect-[4/3] overflow-hidden bg-paper">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs font-semibold text-ink-muted">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {s.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Learn more
                  <LuArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HServicesSec;
