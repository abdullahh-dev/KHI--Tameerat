import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import { company, services } from '../../data/site';
import Logo from '../components/Logo';

const socials = [
  { label: 'Facebook', href: company.social.facebook, icon: FaFacebookF },
  { label: 'Instagram', href: company.social.instagram, icon: FaInstagram },
  { label: 'LinkedIn', href: company.social.linkedin, icon: FaLinkedinIn },
];

const colTitle =
  'text-xs font-semibold uppercase tracking-[0.18em] text-white/40';
const linkCls = 'text-sm text-white/70 transition-colors hover:text-white';

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" aria-label={`${company.name} home`}>
            <Logo light />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Engineering-led construction, renovation and estimation services
            across Pakistan and the USA.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand-lime hover:bg-brand-lime hover:text-ink">
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className={colTitle}>Company</h2>
          <ul className="mt-5 space-y-3">
            <li><Link to="/about" className={linkCls}>About</Link></li>
            <li><Link to="/careers" className={linkCls}>Careers</Link></li>
            <li><Link to="/contact" className={linkCls}>Contact</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className={colTitle}>Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/${s.slug}`} className={linkCls}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h2 className={colTitle}>Get in touch</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={company.phoneHref} className={`${linkCls} flex items-center gap-3`}>
                <LuPhone className="h-4 w-4 text-brand-lime" /> {company.phone}
              </a>
            </li>
            <li>
              <a href={company.emailHref} className={`${linkCls} flex items-center gap-3`}>
                <LuMail className="h-4 w-4 text-brand-lime" /> {company.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/70">
              <LuMapPin className="h-4 w-4 shrink-0 text-brand-lime" />
              {company.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
