import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChevronDown, Check, Plus } from 'lucide-react';
import { contactService, membershipService } from '../../services/api';
import { useCollection } from '../../hooks/useCollection';
const phone = z
  .string()
  .trim()
  .max(30)
  .refine((s) => !s || /^[+\d\s()-]{7,30}$/.test(s), 'Enter a valid contact number.');
const common = {
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.email('Please enter a valid email address.').max(254),
  phone,
};
const schemas = {
  contact: z.object({
    ...common,
    subject: z.string().trim().min(3, 'Please add a subject.').max(160),
    message: z.string().trim().min(15, 'Please write at least 15 characters.').max(5000),
  }),
  membership: z.object({
    ...common,
    faculty: z.string().trim().min(2, 'Please enter your faculty.').max(120),
    programme: z.string().trim().max(160),
    academicYear: z.string().trim().max(40),
    avenue: z.string().min(1, 'Please choose an avenue.'),
    motivation: z
      .string()
      .trim()
      .min(20, 'Tell us a little more: at least 20 characters.')
      .max(3000),
  }),
};
export default function EnquiryForm({ kind = 'contact', subject = '' }) {
  const joining = kind === 'membership';
  const { data: avenues } = useCollection('avenues');
  const [feedback, setFeedback] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schemas[kind]),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject,
      message: '',
      faculty: '',
      programme: '',
      academicYear: '',
      avenue: '',
      motivation: '',
    },
    mode: 'onBlur',
  });
  function field(
    name,
    label,
    { type = 'text', optional = false, textarea = false, options = null, autoComplete } = {},
  ) {
    const id = `${kind}-${name}`;
    return (
      <div className={`form-field ${textarea ? 'full-width' : ''}`}>
        <label htmlFor={id}>
          {label}
          {optional ? <span> (optional)</span> : <span aria-hidden="true"> *</span>}
        </label>
        {options ? (
          <div className="select-wrap">
            <select
              id={id}
              {...register(name)}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? `${id}-error` : undefined}
              required={!optional}
            >
              <option value="">Choose your avenue</option>
              {options.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.name}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </div>
        ) : textarea ? (
          <textarea
            id={id}
            rows={5}
            {...register(name)}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${id}-error` : undefined}
            required={!optional}
          />
        ) : (
          <input
            id={id}
            type={type}
            autoComplete={autoComplete}
            {...register(name)}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${id}-error` : undefined}
            required={!optional}
          />
        )}
        {errors[name] && (
          <p className="field-error" id={`${id}-error`} role="alert">
            {errors[name].message}
          </p>
        )}
      </div>
    );
  }
  async function submit(values) {
    setFeedback(null);
    try {
      const result = await (joining ? membershipService : contactService).submit(values);
      setFeedback({
        message:
          result.mode === 'demo'
            ? result.message
            : 'Your submission has been received by the connected club service.',
        type: 'success',
      });
    } catch {
      setFeedback({
        message: 'Your details could not be submitted. Please try again later.',
        type: 'error',
      });
    }
  }
  return (
    <form className="enquiry-form" noValidate onSubmit={handleSubmit(submit)}>
      <div className="form-heading">
        <h2>{joining ? 'Start your next chapter.' : 'Let’s start a conversation.'}</h2>
        <p>
          {import.meta.env.VITE_API_BASE_URL
            ? 'Fields marked * are required.'
            : 'Preview mode · This form checks your details. It does not send or save them.'}
        </p>
      </div>
      <div className="form-grid">
        {field('name', 'Full name', { autoComplete: 'name' })}
        {field('email', 'Email address', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Contact number', { type: 'tel', optional: true, autoComplete: 'tel' })}
        {joining ? (
          <>
            {field('faculty', 'Faculty')}
            {field('programme', 'Degree programme', { optional: true })}
            {field('academicYear', 'Academic year', { optional: true })}
            {field('avenue', 'Interested avenue', { options: avenues })}
            {field('motivation', 'What brings you to Rotaract?', { textarea: true })}
          </>
        ) : (
          <>
            {field('subject', 'Subject')}
            {field('message', 'Your message', { textarea: true })}
          </>
        )}
      </div>
      <p className="form-privacy">
        Only share information you’re comfortable providing. Please leave sensitive personal
        information out of your message.
      </p>
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? 'Checking…'
          : import.meta.env.VITE_API_BASE_URL
            ? joining
              ? 'Submit application'
              : 'Send enquiry'
            : 'Check my details'}
        <Plus size={18} />
      </button>
      {feedback && (
        <div className={`form-feedback ${feedback.type}`} role="status" tabIndex={-1}>
          <Check size={20} />
          <p>{feedback.message}</p>
        </div>
      )}
    </form>
  );
}
