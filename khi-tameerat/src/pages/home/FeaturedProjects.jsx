import { Link } from 'react-router-dom';
import { LuArrowUpRight, LuMapPin } from 'react-icons/lu';
import { projects } from '../../data/projects';
import { services } from '../../data/site';
import SectionHeading from '../../components/ui/SectionHeading';
import Reveal from '../../components/ui/Reveal';

const titleFor = (slug) => services.find((s) => s.slug === slug)?.title ?? slug;

// Hand-picked mix across all three services
const featured = [
  { slug: 'construction', project: projects.construction[1] },
  { slug: 'renovation', project: projects.renovation[1] },
  { slug: 'estimation', project: projects.estimation[0] },
  { slug: 'construction', project: projects.construction[2] },
].filter((f) => f.project);

const layout = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1',
  'md:col-span-1',
  'md:col-span-2',
];

function FeaturedProjects() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Featured work" title="Projects we're proud of" />
          <Link
            to="/construction"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
            View all projects
            <LuArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {featured.map(({ slug, project }, i) => (
            <Reveal key={project.title} delay={i * 100} className={layout[i]}>
              <Link
                to={`/${slug}`}
                className="group relative block h-full overflow-hidden rounded-3xl bg-paper">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  {titleFor(slug)}
                </span>
                <span className="absolute right-5 top-5 flex h-10 w-10 -rotate-45 items-center justify-center rounded-full bg-brand-lime text-night opacity-0 transition-all duration-300 group-hover:rotate-0 group-hover:opacity-100">
                  <LuArrowUpRight className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <LuMapPin className="h-3.5 w-3.5" /> {project.location}
                  </p>
                  <h3
                    className={`mt-1.5 font-bold !text-white ${
                      i === 0 ? 'text-2xl md:text-3xl' : 'text-lg'
                    }`}>
                    {project.title}
                  </h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
