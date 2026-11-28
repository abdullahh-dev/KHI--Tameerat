import mark from '../../assets/images/logo/logo-mark.png';

/**
 * Logo mark + wordmark. The source PNG contains white text under the icon,
 * so we crop to the icon (top ~84%) with overflow-hidden.
 */
function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-3">
      <span className="block h-[22px] w-[44px] overflow-hidden">
        <img src={mark} alt="" className="w-full" width="44" height="26" />
      </span>
      <span
        className={`font-display text-[17px] font-extrabold uppercase tracking-[0.08em] ${
          light ? 'text-white' : 'text-ink'
        }`}>
        KHI <span className="font-semibold text-ink-muted">Tameraat</span>
      </span>
    </span>
  );
}

export default Logo;
