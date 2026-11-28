import { team } from '../../data/team';

function TeamSection() {
  return (
    <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {team.map((m) => (
        <figure key={m.name} className="group">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-paper">
            <img
              src={m.photo}
              alt={m.name}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[30%] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-4">
            <p className="font-display text-base font-bold text-ink">{m.name}</p>
            <p className="mt-0.5 text-sm text-ink-muted">{m.role}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default TeamSection;
