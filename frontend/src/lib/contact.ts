export const CONTACT_EMAIL = 'anjanamadhushanilankoon@gmail.com';
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export type ContactMessage = { name: string; email: string; subject: string; message: string };
export type ContactField = keyof ContactMessage;
export const CONTACT_LIMITS = { name: 100, email: 254, subject: 160, message: 5000 };

type Validation = { ok: true; value: ContactMessage } | { ok: false; field: ContactField; error: string };

export function validateContact(input: unknown): Validation {
  const raw = input && typeof input === 'object' ? input as Record<string, unknown> : {};
  const value = Object.fromEntries(Object.keys(CONTACT_LIMITS).map(key => [key, typeof raw[key] === 'string' ? raw[key].trim() : ''])) as ContactMessage;
  for (const field of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    if (!value[field]) return { ok: false, field, error: `Please enter your ${field}.` };
    if (value[field].length > CONTACT_LIMITS[field]) return { ok: false, field, error: `Please shorten your ${field} to ${CONTACT_LIMITS[field]} characters.` };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email) || /[\r\n]/.test(value.name + value.subject)) {
    return { ok: false, field: /[\r\n]/.test(value.name) ? 'name' : /[\r\n]/.test(value.subject) ? 'subject' : 'email', error: 'Please use a valid email and keep your name and subject on one line.' };
  }
  if (value.message.length < 10) return { ok: false, field: 'message', error: 'Please include at least 10 characters in your message.' };
  return { ok: true, value };
}

export function contactDraftUrl(message: ContactMessage) {
  return `${CONTACT_MAILTO}?subject=${encodeURIComponent(message.subject || 'Portfolio inquiry')}&body=${encodeURIComponent(`Name: ${message.name}\nReply to: ${message.email}\n\n${message.message}`)}`;
}

type EmailSender = (parameters: Record<string, string>) => Promise<{ status: number }>;

export async function deliverContact(message: ContactMessage, send: EmailSender) {
  const result = await send({
    to_email: CONTACT_EMAIL,
    to_name: 'Anjana Madhushan',
    from_name: message.name,
    from_email: message.email,
    reply_to: message.email,
    subject: message.subject,
    message: message.message,
  });
  if (result.status < 200 || result.status >= 300) throw new Error('Message was not accepted.');
}

export function contactErrorMessage(error: unknown) {
  const status = error && typeof error === 'object' && 'status' in error ? error.status : undefined;
  if (status === 429) return 'Please wait a moment before sending another message. Your draft is still here.';
  return 'Your message could not be sent. Please try again or open it in your email app below. Your draft is still here.';
}
