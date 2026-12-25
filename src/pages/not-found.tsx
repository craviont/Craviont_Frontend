import { Link } from "wouter";
import { Page } from "@/components/site/Page";
import { ButtonLink } from "@/components/site/ButtonLink";

export default function NotFound() {
  return (
    <Page title="Page not found | Craviont">
      <section className="wrap page-head not-found">
        <h1 className="display">This page isn't here</h1>
        <p>The address may be mistyped, or the page may have moved.</p>
        <div className="row">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <Link href="/services" className="link">See our services</Link>
        </div>
      </section>
    </Page>
  );
}
