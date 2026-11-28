const defaultItems = [
  'Construction',
  'Renovation',
  'Quantity takeoff',
  'Cost estimation',
  'Architectural drafting',
  'Structural works',
  'Project management',
  'Site supervision',
];

/** Infinite scrolling keyword strip (content is duplicated for a seamless loop). */
function Marquee({ items = defaultItems }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-lg font-bold uppercase tracking-wide md:text-xl">
            {item}
          </span>
          <span className="text-xl" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-y border-night/10 bg-brand-lime py-4 text-night">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default Marquee;
