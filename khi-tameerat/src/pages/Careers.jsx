import { LuArrowRight, LuBriefcase, LuGraduationCap, LuUsers } from 'react-icons/lu';
import bgImg from '../assets/images/bg-images/careers.jpg';
import { company } from '../data/site';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import { gmailComposeUrl, mailtoUrl } from '../lib/email';

const cvEmail = {
  to: company.email,
  subject: 'Job application – [Position]',
  body: `Dear KHI Tameraat team,

I would like to be considered for a role at KHI Tameraat. Please find my CV attached.

Position of interest:
Years of experience:
Phone:

Kind regards,
[Your name]`,
};

const perks = [
  {
    icon: LuGraduationCap,
    title: 'Learn from engineers',
    text: 'Work alongside experienced engineers on real sites and real estimates.',
  },
  {
    icon: LuBriefcase,
    title: 'Varied projects',
    text: 'Residential, commercial and international estimation work.',
  },
  {
    icon: LuUsers,
    title: 'Close-knit team',
    text: 'A small team where your contribution is visible and valued.',
  },
];

function Careers() {
  return (
    <>
      <PageHeader
        image={bgImg}
        eyebrow="Careers"
        title="Build your career with us"
        lead="We are always interested in hearing from talented engineers, estimators and site professionals."
      />

      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Why join" title="Grow with KHI Tameraat" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {perks.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line p-8">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-dashed border-line bg-paper px-8 py-14 text-center md:py-20">
            <p className="eyebrow justify-center">Open positions</p>
            <h2 className="mt-4 text-2xl font-bold md:text-3xl">
              No openings right now
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              We don&apos;t have any vacancies at the moment, but we keep CVs on
              file. Send yours and we&apos;ll reach out when a role opens up.
            </p>
            <a
              href={gmailComposeUrl(cvEmail)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark mt-8">
              Send your CV <LuArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-xs text-ink-muted">
              Opens Gmail. Using another mail app?{' '}
              <a
                href={mailtoUrl(cvEmail)}
                className="font-medium text-ink underline underline-offset-2 hover:text-brand-green">
                Email {company.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Careers;
