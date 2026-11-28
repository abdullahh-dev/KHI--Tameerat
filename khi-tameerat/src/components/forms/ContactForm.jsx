import { yupResolver } from '@hookform/resolvers/yup';
import emailjs from 'emailjs-com';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useState } from 'react';
import { LuArrowRight, LuLoader, LuAlertTriangle } from 'react-icons/lu';
import * as yup from 'yup';
import { company } from '../../data/site';
import { gmailComposeUrl } from '../../lib/email';

// EmailJS config — find these at https://dashboard.emailjs.com
// (Email Services → Service ID, Email Templates → Template ID, Account → Public Key).
// They are public by design: they ship to the browser either way.
const serviceID = 'service_t1yoxmf';
const templateID = 'template_3n2stst';
const publicKey = '11Y6RODWlVy_U5hOx';

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  message: yup.string().required('Message is required'),
});

const toastOpts = { position: 'top-right', autoClose: 5000, theme: 'light' };

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
  } = useForm({ resolver: yupResolver(schema) });
  const [failed, setFailed] = useState(false);

  const formSubmit = async (data) => {
    setFailed(false);
    try {
      const response = await emailjs.send(serviceID, templateID, data, publicKey);
      if (response.status !== 200) throw response;
      toast.success("Thanks! Your message has been sent. We'll be in touch soon.", toastOpts);
      reset({ name: '', email: '', message: '' });
    } catch (error) {
      // Keep the visitor's text so nothing is lost; show a direct-email fallback.
      console.error('Contact form: EmailJS send failed', error?.status, error?.text || error);
      setFailed(true);
    }
  };

  const errCls = (e) => (e ? '!border-red-400 focus:!ring-red-200' : '');

  return (
    <form onSubmit={handleSubmit(formSubmit)} className="space-y-5" noValidate>
      <ToastContainer {...toastOpts} />
      {failed && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-red-300/60 bg-red-50 p-4 text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
          <LuAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Sorry, your message couldn&apos;t be sent.</p>
            <p className="mt-1">
              Your text is still in the form. Please{' '}
              <a
                href={gmailComposeUrl({
                  to: company.email,
                  subject: `Website enquiry from ${getValues('name') || 'a visitor'}`,
                  body: getValues('message') || '',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2">
                email us directly
              </a>{' '}
              at {company.email} or call{' '}
              <a href={company.phoneHref} className="font-semibold underline underline-offset-2">
                {company.phone}
              </a>
              .
            </p>
          </div>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name *" error={errors.name?.message}>
          <input
            {...register('name')}
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={`input ${errCls(errors.name)}`}
          />
        </Field>
        <Field id="email" label="Email *" error={errors.email?.message}>
          <input
            {...register('email')}
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`input ${errCls(errors.email)}`}
          />
        </Field>
      </div>
      <Field id="message" label="Project details *" error={errors.message?.message}>
        <textarea
          {...register('message')}
          id="message"
          rows={6}
          placeholder="Tell us about your project — type, location, timeline and budget."
          className={`input resize-none ${errCls(errors.message)}`}
        />
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {isSubmitting ? (
          <>
            <LuLoader className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <LuArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

export default ContactForm;
