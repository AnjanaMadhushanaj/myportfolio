# Portfolio contact

The selected homepage has two contact paths:

- The header's Let's talk link opens the visitor's email application, addressed to the owner's personal inbox.
- The message section below About sends a notification using the existing EmailJS browser integration. The form collects name, reply email, subject and message. It uses the original `from_name`, `from_email`, `reply_to`, `subject` and `message` template variables and additionally supplies the fixed owner `to_email` and `to_name`.

## Existing configuration

The Vercel project already defines these variables for production and preview. Their values were not printed or committed:

```text
NEXT_PUBLIC_EMAILJS_SERVICE_ID
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
```

Keep the EmailJS template's recipient fixed to the owner's inbox, or mapped to the supplied `to_email` with the provider's recipient restrictions. Keep Reply-To mapped to `reply_to`. Template placeholders should use escaped text variables. Configure permitted website origins and provider-side abuse protection in EmailJS. Client-side checks are usability and basic bot deterrents; they are not a global server-enforced rate limit.

The SDK is configured with a 30-second local throttle and headless-browser blocking. A hidden honeypot avoids accidental bot submissions. Length/format validation, a synchronous pending guard and disabled controls prevent invalid or duplicate visitor submissions. A successful UI state requires the provider to accept the request. Provider errors leave the draft intact and offer a prefilled mailto fallback. No visitor messages are stored in localStorage or a new database.

The existing Resend autoresponder is not called by this form: it is unnecessary for the owner notification, and no Resend configuration was present in the Vercel environment listing. This change does not invent a confirmation email or promise an inbox delivery time.

## Verification

Unit tests use a fake sender to check recipient mapping, validation, accepted responses, rejected responses and draft encoding. They do not send actual emails. Local browser checks cover form layout, validation and fallback behavior. An actual provider-to-inbox delivery has not been tested; check it with one deliberate message on the deployed site after reviewing the EmailJS template and allowed origins.

For local sending, set the three public EmailJS variables in an ignored `frontend/.env.local` file and restart Next.js. Without them the UI offers a prefilled email draft instead of reporting a successful send.
