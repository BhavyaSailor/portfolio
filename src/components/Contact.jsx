import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile, emailHref } from '../data/profile.js';

// Messages are sent with EmailJS (emailjs.com). These three IDs come from your
// EmailJS dashboard and are safe to expose in the browser. Set them in .env and
// in Vercel (Project Settings > Environment Variables), then redeploy.
// If any is missing, the form falls back to opening the visitor's email app.
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const EMAILJS_READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);
const REASONS = ['Job opportunity', 'Project pitch', 'Something else'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initial = { name: '', email: '', reason: REASONS[0], message: '', website: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!v.email.trim()) e.email = 'Enter your email so I can reply.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email, like name@company.com.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters so I know what this is about.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | mailto | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstBad = ['name', 'email', 'message'].find((k) => errs[k]);
    if (firstBad) {
      document.getElementById(`field-${firstBad}`)?.focus();
      return;
    }

    // Hidden field only bots fill in: pretend it worked and send nothing.
    if (values.website) {
      setValues(initial);
      setStatus('success');
      return;
    }

    if (!EMAILJS_READY) {
      const subject = encodeURIComponent(`${values.reason} from ${values.name.trim()}`);
      const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
      window.location.href = `${emailHref}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      // Use these names as {{variables}} in your EmailJS template.
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          reason: values.reason,
          message: values.message.trim(),
          title: `${values.reason} from ${values.name.trim()}`,
          time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        },
        { publicKey: EMAILJS.publicKey }
      );
      setValues(initial);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const done = status === 'success' || status === 'mailto';

  return (
    <section id="contact" className="section section-dark" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro" data-reveal>
          <h2 id="contact-title">Hiring? Let's talk.</h2>
          <p className="section-lede">
            Recruiters and hiring managers: email or a call is the fastest way to reach me. Have a project
            you'd like to pitch? Use the form and tell me what you're building.
          </p>

          <dl className="contact-notes">
            <div>
              <dt>For a job</dt>
              <dd>Share the role, the team and where it is based.</dd>
            </div>
            <div>
              <dt>For a project</dt>
              <dd>Tell me what you are building, who it is for and your timeline.</dd>
            </div>
          </dl>
          <p className="contact-direct">
            Prefer email or a call? <a href="#contact-details">Direct contact details are just below.</a>
          </p>
        </div>

        <div className="form-panel" data-reveal style={{ '--d': 120 }}>
          {done ? (
            <div className="notice notice-success" role="status">
              <h3>{status === 'success' ? 'Message sent' : 'Your email app should open'}</h3>
              <p>
                {status === 'success'
                  ? 'Thanks for reaching out. I will reply to the email you entered.'
                  : 'Your message is filled in. Send it from your email app to reach me. If nothing opened, write to '}
                {status === 'mailto' && <a href={emailHref}>{profile.email}</a>}
                {status === 'mailto' && '.'}
              </p>
              <button type="button" className="btn btn-light" onClick={() => { setStatus('idle'); setValues(initial); }}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="field-website">Leave this empty</label>
                <input id="field-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
              </div>
              <div className="field">
                <label htmlFor="field-reason">I'm contacting you about</label>
                <select id="field-reason" name="reason" value={values.reason} onChange={onChange}>
                  {REASONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="field-name">Your name</label>
                <input
                  id="field-name" name="name" type="text" autoComplete="name"
                  value={values.name} onChange={onChange}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && <p id="err-name" className="field-error">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="field-email">Your email</label>
                <input
                  id="field-email" name="email" type="email" autoComplete="email" inputMode="email"
                  value={values.email} onChange={onChange}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && <p id="err-email" className="field-error">{errors.email}</p>}
              </div>

              <div className="field">
                <label htmlFor="field-message">Message</label>
                <textarea
                  id="field-message" name="message" rows="5"
                  value={values.message} onChange={onChange}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && <p id="err-message" className="field-error">{errors.message}</p>}
              </div>

              {status === 'error' && (
                <div className="notice notice-error" role="alert">
                  <p>
                    The message didn't send. Check your connection and try again, or email me directly at{' '}
                    <a href={emailHref}>{profile.email}</a>.
                  </p>
                </div>
              )}

              <button type="submit" className="btn btn-light" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
