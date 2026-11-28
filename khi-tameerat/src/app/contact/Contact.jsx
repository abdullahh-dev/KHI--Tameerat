import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import bgImg from '../../assets/images/bg-images/contact_us.png';
import { company } from '../../data/site';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/contactusForm/ContactForm';

const channels = [
  { icon: LuPhone, label: 'Call us', value: company.phone, href: company.phoneHref },
  { icon: LuMail, label: 'Email us', value: company.email, href: company.emailHref },
  { icon: LuMapPin, label: 'Visit us', value: company.address },
];

const Contact = () => {
  return (
    <>
      <PageHeader
        image={bgImg}
        eyebrow="Contact"
        title="Let's talk about your project"
        lead="Give us a call or send a message for any questions about our services, a quote, or working with us."
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="eyebrow">Get in touch</p>
            <h2 className="heading-lg mt-4">We&apos;d love to hear from you</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Our team usually responds within one business day.
            </p>

            <ul className="mt-10 space-y-4">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const Tag = href ? 'a' : 'div';
                return (
                  <li key={label}>
                    <Tag
                      {...(href ? { href } : {})}
                      className="flex items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-ink/30">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-green">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-medium uppercase tracking-wider text-ink-muted">
                          {label}
                        </span>
                        <span className="mt-0.5 block font-semibold text-ink">
                          {value}
                        </span>
                      </span>
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-line bg-white p-8 shadow-xl shadow-black/[0.03] md:p-10">
              <h3 className="text-xl font-bold">Send us a message</h3>
              <p className="mt-1 text-sm text-ink-muted">
                Fields marked * are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
