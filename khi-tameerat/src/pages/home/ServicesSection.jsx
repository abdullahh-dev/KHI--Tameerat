import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import { services } from '../../data/site';
import SectionHeading from '../../components/ui/SectionHeading';
import Reveal from '../../components/ui/Reveal';

/**
 * Interactive service list: hovering / focusing a row swaps the sticky
 * preview image on desktop. On mobile each row shows its own thumbnail.
 */
function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="section scroll-mt-16">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Complete building services under one roof"
          />
          <p className="max-w-sm text-ink-soft">
            One accountable team for planning, costing and delivery, so nothing
            gets lost between contractors.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
          <ul className="border-t border-line">
            {services.map((s, i) => {
              const isActive = i === active;
              return (
                <Reveal as="li" key={s.slug} delay={i * 100} className="border-b border-line">
                  <Link
                    to={`/${s.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-8 md:gap-8">
                    <span
                      className={`pt-2 font-display text-sm font-bold transition-colors ${
                        isActive ? 'text-brand-green' : 'text-ink-muted'
                      }`}>
                      0{i + 1}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-2xl font-bold transition-all duration-300 md:text-4xl ${
                          isActive ? 'text-ink lg:translate-x-2' : 'text-ink lg:text-ink/40'
                        }`}>
                        {s.title}
                      </h3>
                      <div
                        className={`grid transition-all duration-500 ease-out ${
                          isActive
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0'
                        }`}>
                        <div className="overflow-hidden">
                          <p className="max-w-md pt-3 text-sm leading-relaxed text-ink-soft md:pl-2">
                            {s.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 md:pl-2">
                            {s.offerings.slice(0, 3).map((o) => (
                              <span
                                key={o}
                                className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">
                                {o}
                              </span>
                            ))}
                          </div>
                          <img
                            src={s.image}
                            alt=""
                            className="mt-5 aspect-[16/9] w-full rounded-2xl object-cover lg:hidden"
                          />
                        </div>
                      </div>
                    </div>
                    <span
                      className={`mt-1 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'rotate-0 border-brand-lime bg-brand-lime text-night'
                          : '-rotate-45 border-line text-ink-muted'
                      }`}>
                      <LuArrowUpRight className="h-5 w-5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper">
              {services.map((s, i) => (
                <img
                  key={s.slug}
                  src={s.image}
                  alt={i === active ? s.title : ''}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-6 pt-20">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-lime">
                  0{active + 1} / 0{services.length}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {services[active].title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
