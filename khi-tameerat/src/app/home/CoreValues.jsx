import {
  LuBadgeCheck,
  LuCalendarClock,
  LuUsers,
  LuHardHat,
  LuLeaf,
  LuLightbulb,
  LuSlidersHorizontal,
  LuWallet,
} from "react-icons/lu";
import SectionHeading from "../components/SectionHeading";

const values = [
  {
    icon: LuHardHat,
    title: "Experienced engineers",
    text: "Every project is led by qualified engineers, not just site supervisors.",
  },
  {
    icon: LuBadgeCheck,
    title: "Quality assurance",
    text: "Materials and workmanship are checked at every stage of the build.",
  },
  {
    icon: LuUsers,
    title: "Client-centric",
    text: "Clear communication and regular updates from day one to handover.",
  },
  {
    icon: LuLeaf,
    title: "Sustainable practices",
    text: "Efficient designs and materials that reduce waste and long-term costs.",
  },
  {
    icon: LuWallet,
    title: "Transparent pricing",
    text: "Detailed estimates and BOQs so you know exactly where money goes.",
  },
  {
    icon: LuLightbulb,
    title: "Practical design",
    text: "Modern, functional solutions tailored to how you will use the space.",
  },
  {
    icon: LuCalendarClock,
    title: "On-time delivery",
    text: "Realistic schedules, actively managed to keep your project on track.",
  },
  {
    icon: LuSlidersHorizontal,
    title: "Tailored solutions",
    text: "From a single renovation to a full build, scoped to your needs.",
  },
];

function CoreValues() {
  return (
    <section className="section bg-paper">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Why choose us"
          title="Top-quality work, on time and on budget"
          lead="We combine engineering rigour with practical site experience to deliver buildings that last."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group bg-white p-8 transition-colors duration-300 hover:bg-ink"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-green transition-colors group-hover:bg-brand-lime group-hover:text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-base font-bold transition-colors group-hover:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft transition-colors group-hover:text-white/60">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
