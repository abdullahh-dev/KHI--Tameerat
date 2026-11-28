import { LuCompass, LuLeaf, LuShieldCheck } from 'react-icons/lu';
import bgImg from '../../assets/images/about-media/aboutusbg.jpeg';
import sideImg from '../../assets/images/services-media/construction.png';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import TeamSection from '../components/team/TeamSection';
import CtaBand from '../components/CtaBand';

const pillars = [
  {
    icon: LuCompass,
    title: 'Careful planning',
    text: 'Accurate estimates and detailed drawings before a single brick is laid.',
  },
  {
    icon: LuShieldCheck,
    title: 'Reliable delivery',
    text: 'Engineer-supervised sites with quality checks at every stage.',
  },
  {
    icon: LuLeaf,
    title: 'Built to last',
    text: 'Sustainable choices that create healthier, longer-lasting buildings.',
  },
];

function About() {
  return (
    <>
      <PageHeader
        image={bgImg}
        eyebrow="About us"
        title="Engineers who build with care"
        lead="Leading innovation in construction for a brighter future."
      />

      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="Experts in construction and practical solutions"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
              <p>
                KHI Tameraat is an engineering firm specialising in
                construction, renovation and estimation services. We have built
                and renovated a wide range of structures, from family homes to
                commercial buildings, for clients with very different needs.
              </p>
              <p>
                What sets us apart is our commitment to thorough construction
                planning and dependable execution, so every client gets the best
                possible outcome. Each project is geared towards
                sustainability, contributing to a healthier environment.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-paper">
              <img
                src={sideImg}
                alt="KHI Tameraat construction site"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-ink p-6 text-white shadow-xl md:left-auto md:right-[-24px] md:w-64">
              <p className="font-display text-3xl font-bold text-brand-lime">
                Pakistan & USA
              </p>
              <p className="mt-1 text-sm text-white/60">
                Projects delivered across two markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Our approach"
            title="How we work"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-green">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our team"
            title="Skilled professionals driving excellence"
            lead="A team of qualified engineers who bring technical depth and hands-on site experience to every project."
          />
          <TeamSection />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export default About;
