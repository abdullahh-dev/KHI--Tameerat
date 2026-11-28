import Reveal from './Reveal';

function SectionHeading({ eyebrow, title, lead, align = 'left', className = '' }) {
  const centered = align === 'center';
  return (
    <Reveal
      className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>
      )}
      <h2 className="heading-lg mt-4">{title}</h2>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-ink-soft md:text-lg">
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
