import { useState, type FormEvent } from 'react';
import { sendContactEmail } from '~/utils/emailjs';

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_ADDRESS = 'renofebriyanto94@gmail.com';

const SOCIALS = [
  { platform: 'GitHub',    handle: 'Reno Febriyanto',   href: 'https://github.com/RenoFebriyanto',           icon: '/Assets/icons/github.png'    },
  { platform: 'LinkedIn',  handle: 'Reno Febriyanto',   href: 'https://www.linkedin.com/in/renofebriyanto/', icon: '/Assets/icons/linkedin.png'  },
  { platform: 'itch.io',   handle: 'catmounth.itch.io', href: 'https://catmounth.itch.io/',                  icon: '/Assets/icons/itch-io.png'   },
  { platform: 'Instagram', handle: '@norigaken',        href: 'https://www.instagram.com/norigaken/',        icon: '/Assets/icons/instagram.png' },
];

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const [form,   setForm]   = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(prev   => ({ ...prev,   [field]: e.target.value }));
      setErrors(prev => ({ ...prev,   [field]: '' }));
    };

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim())                       e.name    = 'Please enter your name';
    if (!form.email.trim())                      e.email   = 'Please enter your email';
    else if (!EMAIL_RE.test(form.email.trim()))  e.email   = 'Please enter a valid email address';
    if (!form.message.trim())                    e.message = 'Please write a message';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link still works
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      await sendContactEmail({
        from_name:  form.name,
        from_email: form.email,
        subject:    form.subject || '(No subject)',
        message:    form.message,
      });
      setStatus('success');
    } catch (err) {
      console.error('[EmailJS]', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section className="contact" id="contact">
      <div className="container">

        <div className="section-header-row reveal">
          <div>
            <span className="section-kicker">04 — Contact</span>
            <h2 className="section-title-xl">Get In<br />Touch.</h2>
          </div>
          <p className="section-lead">
            Open for freelance projects, collaborations, game jams, or just a good conversation
            about Game Tech and 3D. Don&apos;t hesitate to reach out.
          </p>
        </div>

        <div className="contact-grid">

          {/* Left: direct email + socials */}
          <div className="contact-info reveal reveal-delay-1">
            <div className="contact-email-box">
              <span className="contact-info-label">Direct Email</span>
              <div className="contact-email-row">
                <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-email">
                  {EMAIL_ADDRESS}
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn${copied ? ' copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="contact-socials">
              {SOCIALS.map(s => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <div className="social-link-left">
                    <div className="social-link-icon">
                      <img
                        src={s.icon}
                        alt=""
                        aria-hidden="true"
                        className="social-icon-img"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                    <div className="social-link-info">
                      <span className="social-link-platform">{s.platform}</span>
                      <span className="social-link-handle">{s.handle}</span>
                    </div>
                  </div>
                  <span className="social-link-arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="contact-form-wrap reveal reveal-delay-2">
            {status !== 'success' ? (
              <>
                <div className="contact-form-head">
                  <h3 className="contact-form-title">Send a Message</h3>
                  <p className="contact-form-sub">Usually replies within 24 hours.</p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="cf-name">Name</label>
                      <input
                        className="form-input"
                        id="cf-name"
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={set('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'cf-name-error' : undefined}
                      />
                      {errors.name && (
                        <span id="cf-name-error" className="form-error" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="cf-email">Email</label>
                      <input
                        className="form-input"
                        id="cf-email"
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={set('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'cf-email-error' : undefined}
                      />
                      {errors.email && (
                        <span id="cf-email-error" className="form-error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="cf-subject">Subject</label>
                    <input
                      className="form-input"
                      id="cf-subject"
                      type="text"
                      placeholder="Project idea, collab, game jam…"
                      value={form.subject}
                      onChange={set('subject')}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="cf-message">Message</label>
                    <textarea
                      className="form-textarea"
                      id="cf-message"
                      placeholder="Tell me about your project or idea…"
                      value={form.message}
                      onChange={set('message')}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'cf-message-error' : undefined}
                    />
                    {errors.message && (
                      <span id="cf-message-error" className="form-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    className="form-submit"
                    type="submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending'
                      ? 'Sending…'
                      : status === 'error'
                        ? 'Failed — Try Again'
                        : <>Send Message <span className="form-submit-arrow" aria-hidden="true">→</span></>
                    }
                  </button>
                </form>
              </>
            ) : (
              <div className="form-success" role="status" aria-live="polite">
                <div className="form-success-icon" aria-hidden="true">✓</div>
                <div className="form-success-msg">Message Sent!</div>
                <p className="form-success-sub">Thanks — I&apos;ll get back to you soon.</p>
                <button type="button" className="pill-btn pill-btn--light" onClick={handleReset}>
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer strip */}
        <div className="footer-bottom reveal">
          <span>© {new Date().getFullYear()} Reno Febriyanto</span>
          <span>Built with React Router + GSAP + Three.js</span>
          <button
            type="button"
            className="footer-back-top"
            onClick={() => {
              const nav = (window as unknown as Record<string, { goTo?: (i: number) => void }>).PageNav;
              nav?.goTo?.(0);
            }}
          >
            ↑ Back to top
          </button>
        </div>

      </div>
    </section>
  );
}
