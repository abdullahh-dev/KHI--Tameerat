import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LuChevronDown, LuMenu, LuPhone, LuX } from 'react-icons/lu';
import { company, navLinks } from '../../data/site';
import Logo from '../components/Logo';

const linkBase =
  'text-sm font-medium transition-colors duration-200 hover:text-ink';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const dropdownRef = useRef(null);

  // Close menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isServiceActive = navLinks
    .find((l) => l.children)
    ?.children.some((c) => c.to === pathname);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_0_#E6E8E4]' : ''
      }`}>
      <div className="container-site flex h-[72px] items-center justify-between">
        <Link to="/" aria-label={`${company.name} home`}>
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  className={`${linkBase} flex items-center gap-1 ${
                    isServiceActive ? 'text-ink' : 'text-ink-soft'
                  }`}>
                  {link.label}
                  <LuChevronDown
                    className={`h-4 w-4 transition-transform ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`absolute left-1/2 top-full mt-4 w-60 -translate-x-1/2 rounded-xl border border-line bg-white p-2 shadow-xl shadow-black/5 transition-all duration-200 ${
                    servicesOpen
                      ? 'visible translate-y-0 opacity-100'
                      : 'invisible -translate-y-1 opacity-0'
                  }`}>
                  {link.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className={({ isActive }) =>
                        `block rounded-lg px-4 py-2.5 text-sm transition-colors hover:bg-paper ${
                          isActive ? 'font-semibold text-ink' : 'text-ink-soft'
                        }`
                      }>
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  `${linkBase} relative ${
                    isActive
                      ? 'text-ink after:absolute after:-bottom-[26px] after:left-0 after:h-[2px] after:w-full after:bg-brand-lime'
                      : 'text-ink-soft'
                  }`
                }>
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink">
            <LuPhone className="h-4 w-4" />
            {company.phone}
          </a>
          <Link to="/contact" className="btn-dark !py-2.5">
            Get a quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-paper lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}>
          {open ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-line bg-white transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[600px]' : 'max-h-0 border-t-0'
        }`}>
        <nav className="container-site flex flex-col py-4" aria-label="Mobile">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label}>
                <p className="pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  {link.label}
                </p>
                {link.children.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    className={({ isActive }) =>
                      `block py-2.5 pl-3 text-base ${
                        isActive ? 'font-semibold text-ink' : 'text-ink-soft'
                      }`
                    }>
                    {child.label}
                  </NavLink>
                ))}
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  `block py-2.5 text-base ${
                    isActive ? 'font-semibold text-ink' : 'text-ink-soft'
                  }`
                }>
                {link.label}
              </NavLink>
            )
          )}
          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
            <Link to="/contact" className="btn-dark w-full">
              Get a quote
            </Link>
            <a href={company.phoneHref} className="btn-ghost w-full">
              <LuPhone className="h-4 w-4" /> {company.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
