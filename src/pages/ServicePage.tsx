import { Link, useParams } from "wouter";
import { Page } from "@/components/site/Page";
import { ButtonLink } from "@/components/site/ButtonLink";
import { LineArt } from "@/components/site/LineArt";
import { Arrow } from "@/components/site/icons";
import ServiceForm from "@/components/sections/ServiceForm";
import NotFound from "@/pages/not-found";
import { practices } from "@/content/site";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const index = practices.findIndex((p) => p.slug === slug);
  if (index < 0) return <NotFound />;
  const practice = practices[index];
  const next = practices[(index + 1) % practices.length];

  return (
    <Page key={slug} path={`/services/${slug}`} title={`${practice.title} | Craviont`} description={practice.description}>
      <section className={`service-hero t-${practice.slug}`}>
        <div className="service-hero-text">
          <Link href="/services" className="link">All services</Link>
          <div>
            <h1 className="display">{practice.title}</h1>
            <p>{practice.description}</p>
            <ButtonLink href={`/services/${slug}#enquire`}>Ask about this service</ButtonLink>
          </div>
        </div>
        <LineArt name={practice.slug} stroke={2.8} pulses={4} glow />
      </section>

      <section className="section wrap split">
        <div>
          <h2 className="heading">What we can do for you</h2>
          {practice.tools && <p className="aside">We work with {practice.tools.slice(0, -1).join(", ")} and {practice.tools.at(-1)}.</p>}
        </div>
        <dl className="offers">
          {practice.offers.map((o) => <div key={o.name}><dt className="title">{o.name}</dt><dd>{o.text}</dd></div>)}
        </dl>
      </section>

      <section className="section wrap split" id="enquire">
        <div>
          <h2 className="heading">Ask about this service</h2>
          <p className="aside">Share a few details and we'll contact you within 24 hours. The first call is free.</p>
        </div>
        <ServiceForm practice={practice} />
      </section>

      <Link href={`/services/${next.slug}`} className={`next-service t-${next.slug}`}>
        <div className="wrap"><span>Next service</span><strong className="display">{next.title}</strong><Arrow /></div>
        <LineArt name={next.slug} stroke={3} fit="xMidYMid slice" />
      </Link>
    </Page>
  );
}
