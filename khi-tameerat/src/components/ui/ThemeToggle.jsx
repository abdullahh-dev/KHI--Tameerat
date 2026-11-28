import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from '../../hooks/useTheme';

/** @param onDark render for a dark background (e.g. transparent navbar over a hero) */
function ThemeToggle({ onDark = false, className = '' }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border transition-colors ${
        onDark
          ? 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'
          : 'border-line text-ink-soft hover:border-ink/30 hover:text-ink'
      } ${className}`}>
      <LuSun
        className={`absolute h-4 w-4 transition-all duration-500 ${
          isDark ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-6 rotate-90 opacity-0'
        }`}
      />
      <LuMoon
        className={`absolute h-4 w-4 transition-all duration-500 ${
          isDark ? '-translate-y-6 -rotate-90 opacity-0' : 'translate-y-0 rotate-0 opacity-100'
        }`}
      />
    </button>
  );
}

export default ThemeToggle;
