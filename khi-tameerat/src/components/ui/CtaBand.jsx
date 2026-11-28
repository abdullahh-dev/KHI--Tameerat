import { Link } from 'react-router-dom';
import { LuArrowRight, LuPhone } from 'react-icons/lu';
import { company } from '../../data/site';
import Reveal from './Reveal';

function CtaBand({
  title = 'Have a project in mind?',
  lead = 'Tell us about it. Our engineers will get back to you with a clear plan and a transparent estimate.',
}) {
  return (
    <section className="section !pt-0">
      <div className="container-site">
        <Reveal className="bg-grid relative overflow-hidden rounded-3xl bg-night px-8 ring-1 ring-inset ring-white/10 py-14 md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-lime/20 blur-3xl" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="heading-lg !text-white">{title}</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                {lead}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Get a free quote <LuArrowRight className="h-4 w-4" />
              </Link>
              <a href={company.phoneHref} className="btn-ghost-light">
                <LuPhone className="h-4 w-4" /> Call us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default CtaBand;
