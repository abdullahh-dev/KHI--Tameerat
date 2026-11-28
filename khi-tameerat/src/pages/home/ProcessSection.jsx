import { LuClipboardList, LuCalculator, LuHammer, LuKeyRound } from 'react-icons/lu';
import SectionHeading from '../../components/ui/SectionHeading';
import Reveal from '../../components/ui/Reveal';

const steps = [
  {
    icon: LuClipboardList,
    title: 'Consultation',
    text: 'We visit the site, understand your goals and agree on scope and budget.',
  },
  {
    icon: LuCalculator,
    title: 'Estimate & design',
    text: 'Detailed takeoffs, BOQ and drawings give you clear costs before work begins.',
  },
  {
    icon: LuHammer,
    title: 'Build',
    text: 'Engineer-supervised construction with regular progress updates and quality checks.',
  },
  {
    icon: LuKeyRound,
    title: 'Handover',
    text: 'Final inspection, snag fixing and a clean handover, with support afterwards.',
  },
];

function ProcessSection() {
  return (
    <section className="bg-grid section relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-lime/10 blur-[120px]" />
      <div className="container-site relative">
        <SectionHeading
          eyebrow="How we work"
          title={<span className="text-white">A clear process, from first call to keys</span>}
          className="[&_.eyebrow]:!text-brand-lime"
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-brand-lime/60 via-white/15 to-transparent lg:block"
          />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 120} className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-night text-brand-lime">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-5xl font-extrabold text-white/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold !text-white">{title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ProcessSection;
