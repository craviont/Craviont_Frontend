import { Link } from "wouter";
import { Page } from "@/components/site/Page";
import { Arrow } from "@/components/site/icons";
import Hero from "@/components/sections/Hero";
import ServiceStory from "@/components/sections/ServiceStory";
import Clients from "@/components/sections/Clients";
import ProcessBand from "@/components/sections/ProcessBand";
import Closing from "@/components/sections/Closing";

export default function Home() {
  return (
    <Page
      path="/"
      title="Craviont | Technology Services: Web, Mobile, Odoo and Security"
      description="Craviont is a technology services company. We design, build, secure and support web, mobile and Odoo systems for startups and growing businesses."
    >
      <Hero />

      <section id="services">
        <div className="wrap services-head">
          <h2 className="heading">Six services, one team</h2>
          <p>Hire us for a single piece of work, or hand us the whole build.</p>
        </div>
        <ServiceStory />
      </section>

      <section className="t-backend process" id="process">
        <div className="wrap process-head">
          <h2 className="heading">From a tangle of ideas to one clear line</h2>
          <p>Every project runs through the same four stages, so you always know what comes next. <Link href="/process" className="link">See the full process<Arrow /></Link></p>
        </div>
        <ProcessBand />
      </section>

      <Clients />

      <Closing />
    </Page>
  );
}
