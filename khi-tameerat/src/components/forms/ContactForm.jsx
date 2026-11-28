import { yupResolver } from '@hookform/resolvers/yup';
import emailjs from 'emailjs-com';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { LuArrowRight, LuLoader } from 'react-icons/lu';
import * as yup from 'yup';

const serviceID = 'service_t1yoxmf';
const templateID = 'template_3n2stst';
const userID = '11Y6RODWlVy_U5hOx';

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
  } = useForm({ resolver: yupResolver(schema) });

  const formSubmit = async (data) => {
    try {
      const response = await emailjs.send(serviceID, templateID, data, userID);
      if (response.text === 'OK') {
        toast.success("Thanks! Your message has been sent. We'll be in touch soon.", toastOpts);
        reset({ name: '', email: '', message: '' });
      }
    } catch (error) {
      toast.error(error?.text || error?.message || 'Failed to send message. Please try again.', toastOpts);
    }
  };

  const errCls = (e) => (e ? '!border-red-400 focus:!ring-red-200' : '');

  return (
    <form onSubmit={handleSubmit(formSubmit)} className="space-y-5" noValidate>
      <ToastContainer {...toastOpts} />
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
