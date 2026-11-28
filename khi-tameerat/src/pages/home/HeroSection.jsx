import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight, LuArrowDown, LuHardHat } from 'react-icons/lu';
import mainImg from '../../assets/images/bg-images/home.jpg';
import sideImg from '../../assets/images/gallery/2.jpeg';
import estImg from '../../assets/images/services-media/estimation.png';
import { totalProjects } from '../../data/projects';

const words = ['build.', 'renovate.', 'estimate.'];

const stats = [
  { value: `${totalProjects}+`, label: 'Projects delivered' },
  { value: 'PK · US', label: 'Markets served' },
  { value: 'End-to-end', label: 'Concept to handover' },
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block text-brand-lime">
      <span key={i} className="inline-block animate-word-in">
        {words[i]}
      </span>
      <span className="sr-only">build, renovate, estimate.</span>
    </span>
  );
}

function HeroSection() {
  return (
    <section className="bg-grid relative isolate overflow-hidden bg-night text-white">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[480px] w-[480px] rounded-full bg-brand-lime/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[360px] w-[360px] rounded-full bg-brand-forest/20 blur-[100px]" />

      <div className="container-site grid min-h-[100svh] items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
        {/* Copy */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-medium text-white/80 backdrop-blur">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-lime text-night">
              <LuHardHat className="h-3.5 w-3.5" />
            </span>
            Engineering-led construction · Rawalpindi
          </span>

          <h1 className="mt-8 font-display text-[44px] font-extrabold leading-[1.02] tracking-tight !text-white sm:text-6xl lg:text-[76px]">
            Crafting dreams.
            <br />
            We <RotatingWord />
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
            From accurate cost estimates to finished buildings, our engineers take
            your project from concept to completion, on time and on budget.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary group">
              Start your project
              <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a href="#services" className="btn-ghost-light">
              Explore services
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                  {s.label}
                </dt>
                <dd className="font-display text-xl font-bold text-white sm:text-2xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Collage */}
        <div className="relative mx-auto hidden w-full max-w-[520px] md:block">
          <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] ring-1 ring-white/10">
            <img src={mainImg} alt="Completed KHI Tameraat building" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
          </div>

          <div className="absolute -left-2 bottom-10 aspect-square w-[44%] overflow-hidden rounded-3xl border-4 border-night shadow-2xl">
            <img src={sideImg} alt="Construction on site" className="h-full w-full object-cover" />
          </div>

          {/* Floating cards */}
          <div className="absolute -left-6 top-10 flex animate-float items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 pr-5 backdrop-blur-xl">
            <img src={estImg} alt="" className="h-11 w-11 rounded-xl object-cover" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-white/50">Estimation</p>
              <p className="text-sm font-semibold text-white">Takeoffs for USA projects</p>
            </div>
          </div>

          <div
            className="absolute -right-3 bottom-24 animate-float rounded-2xl bg-brand-lime p-4 text-night shadow-xl"
            style={{ animationDelay: '-3s' }}>
            <p className="font-display text-3xl font-extrabold leading-none">{totalProjects}+</p>
            <p className="mt-1 text-xs font-semibold">projects completed</p>
          </div>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white lg:flex">
        Scroll
        <LuArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

export default HeroSection;
