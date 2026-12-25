import { Building2, Cog } from "lucide-react";
import { Arrow } from "@/components/site/icons";
import { clients, type Client } from "@/content/site";

const icons: Record<Client["icon"], typeof Cog> = { building: Building2, cog: Cog };

export default function Clients() {
  return (
    <section className="t-frontend clients" aria-labelledby="clients-title">
      <div className="wrap">
        <h2 className="heading" id="clients-title">Clients we have worked with</h2>
        <ul>
          {clients.map((c) => {
            const Icon = icons[c.icon];
            return (
              <li key={c.name}>
                <div className="client-head">
                  <span className="client-icon"><Icon strokeWidth={1.4} aria-hidden="true" /></span>
                  <div><h3 className="title">{c.name}</h3><p>{c.about}</p></div>
                </div>
                {c.quote ? <blockquote>{c.quote}</blockquote> : <p className="client-summary">{c.summary}</p>}
                {c.person && <p className="client-end">{c.person}</p>}
                {c.link && <a className="link client-end" href={c.link.href} target="_blank" rel="noopener noreferrer">{c.link.label}<Arrow /></a>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
