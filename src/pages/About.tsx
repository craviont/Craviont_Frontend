import { Page } from "@/components/site/Page";
import { LineArt } from "@/components/site/LineArt";
import Closing from "@/components/sections/Closing";
import { principles, reasons } from "@/content/site";

export default function AboutPage() {
  return (
    <Page
      path="/about"
      title="About Craviont | Technology Services Company"
      description="Craviont is a technology services company focused on clarity, precision and thoughtful execution."
    >
      <section className="t-full-stack about-hero">
        <div className="wrap"><h1 className="heading">Technology should solve real problems and scale with ambition</h1></div>
        <LineArt name="mark" stroke={5} fit="xMinYMid meet" pulses={4} glow />
      </section>

      <section className="section wrap split">
        <h2 className="heading">Who we are</h2>
        <div className="prose">
          <p>Craviont is a technology services company. We work with businesses that want more than just software. They want systems that are reliable, secure, and built with long-term growth in mind.</p>
          <p>From early-stage ideas to mature platforms, we help turn vision into well-engineered digital solutions. Every project starts with understanding the business behind the idea, not just the requirements on paper.</p>
        </div>
      </section>

      <section className="t-frontend mission">
        <div className="wrap"><h2 className="title">Our mission</h2><p>To make complex technology approachable and useful, with software that works, scales, and feels intuitive to the people using it every day.</p></div>
      </section>

      <section className="section wrap split">
        <h2 className="heading">What you can expect from us</h2>
        <dl className="offers">
          {[...principles, ...reasons].map((r) => <div key={r.title}><dt className="title">{r.title}</dt><dd>{r.text}</dd></div>)}
        </dl>
      </section>
      <Closing />
    </Page>
  );
}
