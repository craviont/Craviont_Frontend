import { ButtonLink } from "@/components/site/ButtonLink";
import { LineArt } from "@/components/site/LineArt";
import { contact } from "@/content/site";

export default function Closing() {
  return (
    <section className="closing t-security">
      <LineArt name="signal" className="closing-art" fit="xMaxYMax meet" stroke={3.2} pulses={3} />
      <div className="wrap">
        <h2 className="display">Tell us what you need</h2>
        <p>The first call is free, and we reply within 24 hours.</p>
        <div className="row">
          <ButtonLink href="/contact">Get a free consultation</ButtonLink>
          <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
    </section>
  );
}
