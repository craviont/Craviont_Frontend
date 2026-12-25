import { Page } from "@/components/site/Page";

export default function TermsAndConditions() {
  return (
    <Page
      path="/terms-conditions"
      title="Terms & Conditions | Craviont"
      description="The terms that apply when you use the Craviont website."
    >
      <div className="wrap legal-page">
        <div className="page-head">
          <h1 className="display">Terms &amp; conditions</h1>
          <p>Last updated: January 2026</p>
        </div>
        <div className="legal">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. Any participation in this service will constitute acceptance of this agreement.</p>
          </section>
          <section>
            <h2>2. Intellectual Property</h2>
            <p>The Site and its original content, features, and functionality are owned by Craviont and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
          </section>
          <section>
            <h2>3. User Conduct</h2>
            <p>You agree to use the Site only for lawful purposes. You are prohibited from posting on or transmitting through the Site any material that is harmful, threatening, abusive, harassing, defamatory, vulgar, or otherwise objectionable.</p>
          </section>
          <section>
            <h2>4. Limitation of Liability</h2>
            <p>Craviont shall not be liable for any damages that result from the use of, or the inability to use, the materials on this site or the performance of the products, even if Craviont has been advised of the possibility of such damages.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
