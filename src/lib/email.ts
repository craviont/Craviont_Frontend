const env = import.meta.env;

const templates = {
  contact: env.VITE_EMAILJS_CONTACT_US_TEMPLATE_ID as string | undefined,
  service: env.VITE_EMAILJS_SERVICE_REQUEST_TEMPLATE_ID as string | undefined,
};

/** Sends a form through EmailJS. Throws when it fails or when the keys are not set (see .env.example). */
export async function sendEmail(form: keyof typeof templates, params: Record<string, string | undefined>) {
  const service = env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
  const template = templates[form];
  if (!service || !publicKey || !template) {
    throw new Error("EmailJS is not configured: set the VITE_EMAILJS_* values (see .env.example).");
  }
  const { default: emailjs } = await import("@emailjs/browser");
  await emailjs.send(service, template, params, publicKey);
}
