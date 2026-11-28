import kabeer from '../../../assets/images/team_images/kabeer.jpg';
import ilman from '../../../assets/images/team_images/Ilman.png';
import nadeem from '../../../assets/images/team_images/nadeem.png';
import haseeb from '../../../assets/images/team_images/haseeb.jpg';
import junaid from '../../../assets/images/team_images/junaid.jpg';
import mahira from '../../../assets/images/team_images/mahira.jpg';
import zeeshan from '../../../assets/images/team_images/zeeshan.jpg';

const team = [
  { name: 'Engr. Muhammad Kabeer', src: kabeer, title: 'CEO' },
  { name: 'Engr. Ilman Awan', src: ilman, title: 'Founder' },
  { name: 'Engr. Haseeb Ali Khan', src: haseeb, title: 'Co-Founder & Operations Manager' },
  { name: 'Engr. Muhammad Junaid', src: junaid, title: 'Director Build Out' },
  { name: 'Engr. Muhammad Nadeem', src: nadeem, title: 'Director Maintenance' },
  { name: 'Engr. Mahira Zulifqar', src: mahira, title: 'HR Manager' },
  { name: 'Engr. Zeeshan Ahmed', src: zeeshan, title: 'Director Contracts & Business Development' },
];

function TeamSection() {
  return (
    <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {team.map((t) => (
        <figure key={t.name} className="group">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-paper">
            <img
              src={t.src}
              alt={t.name}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[30%] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-4">
            <p className="font-display text-base font-bold text-ink">{t.name}</p>
            <p className="mt-0.5 text-sm text-ink-muted">{t.title}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default TeamSection;
