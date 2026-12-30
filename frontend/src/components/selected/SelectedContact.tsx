'use client';

import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { CONTACT_LIMITS, CONTACT_MAILTO, contactDraftUrl, contactErrorMessage, deliverContact, validateContact, type ContactField, type ContactMessage } from '@/lib/contact';

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '';
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '';
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '';
const configured = Boolean(serviceId && templateId && publicKey);
const emptyMessage: ContactMessage = { name: '', email: '', subject: '', message: '' };

export default function SelectedContact() {
  const [fields, setFields] = useState(emptyMessage);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [invalid, setInvalid] = useState<ContactField>();
  const sending = useRef(false);

  const change = (field: ContactField, value: string) => {
    setFields(current => ({ ...current, [field]: value }));
    if (invalid === field) setInvalid(undefined);
    if (status !== 'sending') { setStatus('idle'); setFeedback(''); }
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    if (new FormData(form).get('website')) {
      setStatus('error');
      setFeedback('Please use the direct email link to get in touch.');
      return;
    }
    const result = validateContact(fields);
    if (!result.ok) {
      setInvalid(result.field);
      setFeedback(result.error);
      setStatus('error');
      (form.elements.namedItem(result.field) as HTMLElement | null)?.focus();
      return;
    }
    if (!configured) {
      setStatus('error');
      setFeedback('Message sending is temporarily unavailable. Open your draft in your email app below.');
      return;
    }
    sending.current = true;
    setStatus('sending');
    setFeedback('Sending your message…');
    setInvalid(undefined);
    try {
      await deliverContact(result.value, parameters => emailjs.send(serviceId, templateId, parameters, {
        publicKey,
        blockHeadless: true,
        limitRate: { id: 'portfolio-contact', throttle: 30000 },
      }));
      setFields(emptyMessage);
      setStatus('success');
      setFeedback('Message submitted. Thank you for getting in touch!');
    } catch (error) {
      setStatus('error');
      setFeedback(contactErrorMessage(error));
    } finally {
      sending.current = false;
    }
  }

  const inputProps = (field: ContactField) => ({
    id: `message-${field}`,
    name: field,
    value: fields[field],
    required: true,
    maxLength: CONTACT_LIMITS[field],
    'aria-invalid': invalid === field,
    'aria-describedby': invalid === field ? 'contact-feedback' : undefined,
  });

  return <section id="contact" className="wrap block contact-section" aria-labelledby="contact-heading">
    <div className="contact-intro"><p className="contact-eyebrow">Have something in mind?</p><h2 id="contact-heading">Let’s build<br /> something together<span>.</span></h2><p>Have an opportunity, a project idea or a question about my work? Leave a message and I’ll get back to you by email.</p><a className="textlink" href={CONTACT_MAILTO}>Email me directly <span aria-hidden="true">↗</span></a></div>
    <form className="message-form" onSubmit={submit} noValidate aria-label="Send Anjana a message" aria-busy={status === 'sending'}>
      <fieldset disabled={status === 'sending'}><legend className="contact-sr-only">Your message</legend>
        <div className="message-grid"><div><label htmlFor="message-name">Your name</label><input {...inputProps('name')} autoComplete="name" placeholder="Your name" onChange={event => change('name', event.target.value)} /></div><div><label htmlFor="message-email">Your email</label><input {...inputProps('email')} type="email" autoComplete="email" placeholder="you@example.com" onChange={event => change('email', event.target.value)} /></div></div>
        <label htmlFor="message-subject">Subject</label><input {...inputProps('subject')} placeholder="What would you like to discuss?" onChange={event => change('subject', event.target.value)} />
        <label htmlFor="message-message">Message</label><textarea {...inputProps('message')} rows={6} minLength={10} placeholder="Tell me a little about it…" onChange={event => change('message', event.target.value)} />
        <div className="contact-honeypot" aria-hidden="true"><label htmlFor="message-website">Website</label><input id="message-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="message-caption"><small>I’ll use your email to reply to your message.</small><small>{fields.message.length}/{CONTACT_LIMITS.message}</small></div>
        <button className="button primary" type="submit">{status === 'sending' ? 'Sending…' : 'Send message'}<span aria-hidden="true"> ↗</span></button>
      </fieldset>
      <div id="contact-feedback" className={`contact-feedback ${status}`} role={status === 'error' ? 'alert' : 'status'} aria-live={status === 'error' ? 'assertive' : 'polite'}>{feedback}</div>
      {(status === 'error' || !configured) && <a className="textlink contact-fallback" href={contactDraftUrl(fields)}>Open draft in your email app ↗</a>}
    </form>
  </section>;
}
