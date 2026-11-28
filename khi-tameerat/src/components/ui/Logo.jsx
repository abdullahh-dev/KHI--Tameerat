import mark from '../../assets/images/logo/logo-mark.png';

/**
 * Logo mark + wordmark. The source PNG contains white text under the icon,
 * so we crop to the icon (top ~84%) with overflow-hidden.
 */
function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="block h-[19px] w-[38px] overflow-hidden">
        <img src={mark} alt="" className="w-full" width="38" height="22" />
      </span>
      <span
        className={`font-display text-[15px] font-extrabold uppercase tracking-[0.08em] ${
          light ? 'text-white' : 'text-ink'
        }`}>
        KHI <span className="font-semibold text-ink-muted">Tameraat</span>
      </span>
    </span>
  );
}

export default Logo;
