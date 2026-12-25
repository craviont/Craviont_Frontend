import { Link } from "wouter";
import { ButtonLink } from "@/components/site/ButtonLink";
import { LineArt } from "@/components/site/LineArt";

export default function Hero() {
  return (
    <section className="hero t-backend">
      <LineArt name="mark" className="hero-art" fit="xMinYMid meet" stroke={2.6} pulses={7} glow />
      <div className="wrap hero-text">
        <h1 className="display">
          {["We build the", "technology", "growing businesses", "run on"].map((line, i) => (
            <span className="rise" key={line}><span style={{ animationDelay: `${0.1 + i * 0.08}s` }}>{line} </span></span>
          ))}
        </h1>
        <div className="hero-foot">
          <p>Craviont is a technology services company. We design, build, secure and support web, mobile and Odoo systems.</p>
          <div className="row">
            <ButtonLink href="/contact">Get a free consultation</ButtonLink>
            <Link href="/services" className="link">See our services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
