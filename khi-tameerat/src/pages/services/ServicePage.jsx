import { LuCheck } from 'react-icons/lu';
import { services } from '../../data/site';
import { projects } from '../../data/projects';
import PageHeader from '../../components/ui/PageHeader';
import SectionHeading from '../../components/ui/SectionHeading';
import ProjectCard from '../../components/ui/ProjectCard';
import CtaBand from '../../components/ui/CtaBand';
import Reveal from '../../components/ui/Reveal';

/**
 * Shared template for Construction / Estimation / Renovation pages.
 * Content comes from src/data/site.js and src/data/projects.js.
 */
function ServicePage({ slug }) {
  const service = services.find((s) => s.slug === slug);
  const list = projects[slug] ?? [];

  return (
    <>
      <PageHeader
        image={service.heroImage}
        eyebrow="Our services"
        title={service.title}
        lead={service.summary}
        crumbs={['Services']}
      />

      {/* Overview */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Overview"
            title={`${service.title} you can rely on`}
            lead={service.intro}
          />
          <div className="rounded-2xl border border-line bg-paper p-8 md:p-10">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
              What&apos;s included
            </h3>
            <ul className="mt-6 space-y-4">
              {service.offerings.map((o) => (
                <li key={o} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-lime">
                    <LuCheck className="h-3 w-3 text-night" strokeWidth={3} />
                  </span>
                  <span className="text-[15px]">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-paper">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Portfolio" title="Selected projects" />
            <p className="text-sm font-medium text-ink-muted">
              {list.length} project{list.length === 1 ? '' : 's'}
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 md:pt-28">
        <CtaBand />
      </div>
    </>
  );
}

export default ServicePage;
