import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './index.scss'

const Contact = () => {
  const form = useRef(null)
  const [status, setStatus] = useState('idle')
  const sendEmail = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await emailjs.sendForm(
        'service_eddn63z',
        'template_k0c955j',
        form.current,
        '3lKVLKfI_7EMKu1x-'
      )
      form.current.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }
  return (
    <div className="container contact-page">
      <header className="page-intro">
        <p className="eyebrow">Contact / Start a conversation</p>
        <h1>
          Good things start
          <br />
          with a hello.
        </h1>
        <p>
          Have a software engineering opportunity, a project to discuss, or a
          question about my work? I’d be glad to connect.
        </p>
      </header>
      <div className="contact-grid">
        <section className="contact-details" aria-label="Contact details">
          <h2>Let’s connect.</h2>
          <p>Send a note here or reach out directly.</p>
          <a className="email-link" href="mailto:j.isaac.adams@icloud.com">
            j.isaac.adams@icloud.com
          </a>
          <dl>
            <dt>Based in</dt>
            <dd>Charlotte / Raleigh, North Carolina</dd>
            <dt>Find me online</dt>
            <dd className="contact-social">
              <a
                href="https://www.linkedin.com/in/j-isaacadams/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/j-isaac-adams"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </dd>
          </dl>
          <a
            className="text-link"
            href={`${process.env.PUBLIC_URL}/JIsaacAdamsResume.pdf`}
            target="_blank"
            rel="noreferrer"
          >
            View my résumé (PDF)
          </a>
          <span className="contact-code tags" aria-hidden="true">
            &lt;let’s build something /&gt;
          </span>
        </section>
        <form
          className="contact-form"
          ref={form}
          onSubmit={sendEmail}
          aria-label="Send a message"
          aria-busy={status === 'sending'}
        >
          <div className="form-row">
            <div>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                maxLength={120}
              />
            </div>
            <div>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </div>
          </div>
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            placeholder="What’s on your mind?"
            required
            maxLength={200}
          />
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me a little about your opportunity or idea…"
            required
            rows={6}
            maxLength={5000}
          />
          <div className="form-bottom">
            <span>All fields are required.</span>
            <button
              className="button button-primary"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </div>
          <div
            className={`form-status ${status}`}
            role="status"
            aria-live="polite"
          >
            {status === 'success' &&
              'Thanks for reaching out. Your message has been sent.'}
            {status === 'error' && (
              <>
                Your message couldn’t be sent. Please try again or{' '}
                <a href="mailto:j.isaac.adams@icloud.com">email me directly</a>.
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
export default Contact
