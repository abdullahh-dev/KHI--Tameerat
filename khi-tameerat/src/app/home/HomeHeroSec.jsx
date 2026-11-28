import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import bgImg from '../../assets/images/bg-images/home.jpg';
import { totalProjects } from '../../data/projects';
import { services } from '../../data/site';

const stats = [
  { value: `${totalProjects}+`, label: 'Projects delivered' },
  { value: services.length, label: 'Core services' },
  { value: 'PK · US', label: 'Markets served' },
  { value: 'End-to-end', label: 'Concept to handover' },
];

function HomeHeroSec() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src={bgImg}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />

      <div className="container-site flex min-h-[calc(100vh-72px)] flex-col justify-center py-24">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow !text-brand-lime">
            Construction · Renovation · Estimation
          </p>
          <h1 className="heading-xl mt-6 !text-white">
            Crafting dreams.
            <br />
            We <span className="text-brand-lime">build</span>, we{' '}
            <span className="text-brand-lime">renovate</span>.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            An engineering-led construction company in Rawalpindi. From accurate
            cost estimates to finished buildings, we take your project from
            concept to completion.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">
              Get a free quote <LuArrowRight className="h-4 w-4" />
            </Link>
            <a href="#services" className="btn-ghost-light">
              Explore services
            </a>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-t border-white/10 bg-ink/60 backdrop-blur">
        <dl className="container-site grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse gap-1 px-2 py-6 md:px-8 md:first:pl-0">
              <dt className="text-xs font-medium uppercase tracking-wider text-white/50">
                {s.label}
              </dt>
              <dd className="font-display text-3xl font-bold text-white">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default HomeHeroSec;
