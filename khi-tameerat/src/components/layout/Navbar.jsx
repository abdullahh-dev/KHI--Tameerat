import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LuArrowRight, LuArrowUpRight, LuChevronDown, LuPhone } from 'react-icons/lu';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { company, navLinks, services } from '../../data/site';
import Logo from '../ui/Logo';
import ThemeToggle from '../ui/ThemeToggle';

const socials = [
  { label: 'Facebook', href: company.social.facebook, icon: FaFacebookF },
  { label: 'Instagram', href: company.social.instagram, icon: FaInstagram },
  { label: 'LinkedIn', href: company.social.linkedin, icon: FaLinkedinIn },
];

/** Animated two-bar burger that morphs into an X. */
function Burger({ open, onDark }) {
  const bar = `absolute left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full transition-all duration-300 ${
    onDark ? 'bg-white' : 'bg-ink'
  }`;
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <span className={`${bar} ${open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[6px]'}`} />
      <span className={`${bar} ${open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-[13px]'}`} />
    </span>
  );
}

function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 });

  const navRef = useRef(null);
  const progressRef = useRef(null);
  const closeTimer = useRef(null);

  // Over the dark page banner the bar is transparent with white text;
  // after scrolling it becomes a floating glass pill.
  const floating = scrolled && !mobileOpen;
  const onDark = !floating;

  const isServiceActive = services.some((s) => `/${s.slug}` === pathname);

  // Reset menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setHidden(false);
  }, [pathname]);

  // Scroll: floating state, hide-on-scroll-down, progress bar
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 320 && y > lastY + 4) setHidden(true);
      else if (y < lastY - 4 || y < 320) setHidden(false);
      lastY = y;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; Escape closes menus
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // Sliding highlight behind desktop links
  const moveTo = (el) =>
    el && setPill({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });

  const resetPill = useCallback(() => {
    const el = navRef.current?.querySelector('[aria-current="page"], [data-active="true"]');
    if (el) moveTo(el);
    else setPill((p) => ({ ...p, opacity: 0 }));
  }, []);

  useLayoutEffect(() => {
    resetPill();
    window.addEventListener('resize', resetPill);
    document.fonts?.ready.then(resetPill);
    return () => window.removeEventListener('resize', resetPill);
  }, [pathname, resetPill]);

  // Mega menu hover intent
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  const linkTone = (active) =>
    onDark
      ? active
        ? 'text-white'
        : 'text-white/70 hover:text-white'
      : active
      ? 'text-ink'
      : 'text-ink-soft hover:text-ink';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${
          hidden && !mobileOpen && !megaOpen ? '-translate-y-[120%]' : 'translate-y-0'
        }`}>
        <div
          className={`transition-[padding] duration-500 ${floating ? 'px-3 pt-3' : 'px-0 pt-0'}`}>
          <div
            className={`relative mx-auto flex h-nav items-center justify-between border transition-all duration-500 ease-out ${
              floating
                ? 'max-w-[1120px] rounded-full border-line bg-surface/75 pl-5 pr-2 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/40'
                : 'max-w-site border-transparent bg-transparent px-5 md:px-8'
            }`}>
            <Link to="/" aria-label={`${company.name} home`} className="relative z-10">
              <Logo light={onDark} />
            </Link>

            {/* Desktop links */}
            <nav
              ref={navRef}
              aria-label="Main"
              onMouseLeave={resetPill}
              className="relative hidden items-center lg:flex">
              <span
                aria-hidden="true"
                className={`absolute top-1/2 h-9 -translate-y-1/2 rounded-full transition-all duration-300 ease-out ${
                  onDark ? 'bg-white/10' : 'bg-paper'
                }`}
                style={{ left: pill.left, width: pill.width, opacity: pill.opacity }}
              />
              {navLinks.map((link) =>
                link.children ? (
                  <button
                    key={link.label}
                    type="button"
                    data-active={isServiceActive}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen((v) => !v)}
                    onMouseEnter={(e) => {
                      moveTo(e.currentTarget);
                      openMega();
                    }}
                    onMouseLeave={closeMegaSoon}
                    className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${linkTone(
                      isServiceActive || megaOpen
                    )}`}>
                    {link.label}
                    <LuChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        megaOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end
                    onMouseEnter={(e) => moveTo(e.currentTarget)}
                    className={({ isActive }) =>
                      `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${linkTone(
                        isActive
                      )}`
                    }>
                    {link.label}
                  </NavLink>
                )
              )}
            </nav>

            {/* Right side */}
            <div className="relative z-10 flex items-center gap-2">
              <a
                href={company.phoneHref}
                aria-label={`Call ${company.phone}`}
                title={company.phone}
                className={`hidden h-9 w-9 items-center justify-center rounded-full border transition-colors lg:flex ${
                  onDark
                    ? 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'
                    : 'border-line text-ink-soft hover:border-ink/30 hover:text-ink'
                }`}>
                <LuPhone className="h-4 w-4" />
              </a>
              <ThemeToggle onDark={onDark} />
              <Link
                to="/contact"
                className={`group hidden items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-sm font-semibold transition-colors sm:flex ${
                  onDark ? 'bg-brand-lime text-night' : 'bg-ink text-surface'
                }`}>
                Get a quote
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-[-45deg] ${
                    onDark ? 'bg-night text-brand-lime' : 'bg-brand-lime text-night'
                  }`}>
                  <LuArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
                  onDark ? 'hover:bg-white/10' : 'hover:bg-paper'
                }`}>
                <Burger open={mobileOpen} onDark={onDark} />
              </button>
            </div>

            {/* Scroll progress (only when floating) */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-8 bottom-0 h-[2px] overflow-hidden rounded-full transition-opacity duration-300 ${
                floating ? 'opacity-100' : 'opacity-0'
              }`}>
              <span
                ref={progressRef}
                className="block h-full origin-left bg-brand-lime"
                style={{ transform: 'scaleX(0)' }}
              />
            </span>

            {/* Services mega menu (desktop) */}
            <div
              onMouseEnter={openMega}
              onMouseLeave={closeMegaSoon}
              className={`absolute left-1/2 top-full hidden w-[min(960px,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-all duration-300 lg:block ${
                megaOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible -translate-y-2 opacity-0'
              }`}>
              <div className="grid grid-cols-[1fr_1fr_1fr_230px] gap-2 rounded-3xl border border-line bg-surface p-2 shadow-2xl shadow-black/10 dark:shadow-black/50">
                {services.map((s, i) => (
                  <NavLink
                    key={s.slug}
                    to={`/${s.slug}`}
                    className={({ isActive }) =>
                      `group rounded-2xl p-2 transition-colors hover:bg-paper ${
                        isActive ? 'bg-paper' : ''
                      }`
                    }>
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-paper">
                      <img
                        src={s.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 pb-2 pt-4">
                      <p className="flex items-center justify-between text-sm font-bold text-ink">
                        <span>
                          <span className="mr-2 text-xs font-semibold text-ink-muted">
                            0{i + 1}
                          </span>
                          {s.title}
                        </span>
                        <LuArrowUpRight className="h-4 w-4 text-ink-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                        {s.summary}
                      </p>
                    </div>
                  </NavLink>
                ))}
                <div className="bg-grid flex flex-col justify-between rounded-2xl bg-night p-5 text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-lime">
                      Not sure?
                    </p>
                    <p className="mt-3 font-display text-lg font-bold leading-snug">
                      Talk to an engineer about your project.
                    </p>
                  </div>
                  <div className="mt-6 space-y-2">
                    <Link to="/contact" className="btn-primary w-full !py-2.5">
                      Get a quote
                    </Link>
                    <a
                      href={company.phoneHref}
                      className="flex items-center justify-center gap-2 py-1 text-xs text-white/70 hover:text-white">
                      <LuPhone className="h-3.5 w-3.5" /> {company.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu — circular reveal from the burger */}
      <div
        aria-hidden={!mobileOpen}
        className={`bg-grid fixed inset-0 z-40 flex flex-col bg-night text-white transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          mobileOpen ? 'visible' : 'invisible'
        }`}
        style={{
          clipPath: mobileOpen
            ? 'circle(150% at calc(100% - 2.75rem) 1.875rem)'
            : 'circle(0% at calc(100% - 2.75rem) 1.875rem)',
        }}>
        <nav
          aria-label="Mobile"
          className="container-site flex flex-1 flex-col justify-center gap-1 overflow-y-auto pb-8 pt-24">
          {navLinks
            .filter((l) => !l.children)
            .map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                tabIndex={mobileOpen ? 0 : -1}
                style={{ transitionDelay: mobileOpen ? `${200 + i * 70}ms` : '0ms' }}
                className={({ isActive }) =>
                  `group flex items-baseline gap-4 py-2 transition-all duration-500 ${
                    mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  } ${isActive ? 'text-brand-lime' : 'text-white'}`
                }>
                <span className="w-6 text-xs font-semibold text-white/40">0{i + 1}</span>
                <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  {link.label}
                </span>
              </NavLink>
            ))}

          <div
            style={{ transitionDelay: mobileOpen ? '520ms' : '0ms' }}
            className={`mt-8 transition-all duration-500 ${
              mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Services
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {services.map((s) => (
                <NavLink
                  key={s.slug}
                  to={`/${s.slug}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-brand-lime bg-brand-lime text-night'
                        : 'border-white/20 text-white hover:border-white/50'
                    }`
                  }>
                  {s.title}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        <div
          style={{ transitionDelay: mobileOpen ? '600ms' : '0ms' }}
          className={`container-site border-t border-white/10 py-6 transition-all duration-500 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}>
          <Link to="/contact" tabIndex={mobileOpen ? 0 : -1} className="btn-primary w-full">
            Get a free quote <LuArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-5 flex items-center justify-between">
            <a
              href={company.phoneHref}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center gap-2 text-sm text-white/70">
              <LuPhone className="h-4 w-4 text-brand-lime" /> {company.phone}
            </a>
            <div className="flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70">
                  <Icon className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
