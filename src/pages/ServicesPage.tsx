import { Link } from "wouter";
import { Page } from "@/components/site/Page";
import { LineArt } from "@/components/site/LineArt";
import { Arrow } from "@/components/site/icons";
import Closing from "@/components/sections/Closing";
import Engagements from "@/components/sections/Engagements";
import { practices } from "@/content/site";

export default function ServicesPage() {
  return (
    <Page
      path="/services"
      title="Technology Services | Craviont"
      description="UI/UX and frontend, backend and APIs, full-stack development, Odoo, platform support and cyber security services from Craviont."
    >
      <section className="wrap page-head">
        <h1 className="display">Technology services</h1>
        <p>From first design to long-term support. Each service stands on its own, and they fit together when you need the whole build.</p>
      </section>

      <div className="tiles">
        {practices.map((p) => (
          <Link key={p.slug} id={p.slug} href={`/services/${p.slug}`} className={`tile t-${p.slug}`}>
            <LineArt name={p.slug} stroke={3.4} />
            <div>
              <h2 className="heading">{p.title}</h2>
              <p>{p.description}</p>
              <span className="tile-go"><Arrow /></span>
            </div>
          </Link>
        ))}
      </div>

      <Engagements />
      <Closing />
    </Page>
  );
}
