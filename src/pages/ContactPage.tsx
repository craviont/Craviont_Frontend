import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Page } from "@/components/site/Page";
import ContactForm from "@/components/sections/ContactForm";
import Faq from "@/components/sections/Faq";
import { contact } from "@/content/site";

const nextSteps = [
  { title: "We reply within 24 hours", text: "By email, at the address you give us." },
  { title: "We have a free discovery call", text: "We talk through your goals and recommend an approach. We can sign an NDA first." },
  { title: "We start in 3-5 business days", text: "Counted from when we agree on scope and timeline." },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is still there to select */ }
  };
  return (
    <button type="button" className="icon-btn" onClick={copy} aria-label={copied ? "Email address copied" : "Copy email address"}>
      {copied ? <Check strokeWidth={1.8} /> : <Copy strokeWidth={1.6} />}
    </button>
  );
}

export default function ContactPage() {
  return (
    <Page
      path="/contact"
      title="Contact Craviont | Get a Free Consultation"
      description="Tell Craviont what you need. Free discovery call, and a reply within 24 hours."
    >
      <section className="t-backend contact-hero">
        <div className="wrap">
          <h1 className="heading">Tell us what you need</h1>
          <p className="mail"><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a><CopyEmail /></p>
        </div>
      </section>
      <section className="wrap contact">
        <ContactForm />
        <div>
          <h2 className="title">What happens next</h2>
          <ol className="next">
            {nextSteps.map((n) => <li key={n.title}><strong>{n.title}</strong>{n.text}</li>)}
          </ol>
        </div>
      </section>
      <Faq />
    </Page>
  );
}
