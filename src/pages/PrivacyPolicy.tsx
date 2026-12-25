import { Page } from "@/components/site/Page";

export default function PrivacyPolicy() {
  return (
    <Page
      path="/privacy-policy"
      title="Privacy Policy | Craviont"
      description="What information Craviont collects through this website and how it is used."
    >
      <div className="wrap legal-page">
        <div className="page-head">
          <h1 className="display">Privacy policy</h1>
          <p>Last updated: January 2026</p>
        </div>
        <div className="legal">
          <section>
            <h2>1. Introduction</h2>
            <p>At Craviont, we respect your privacy and are committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website.</p>
          </section>
          <section>
            <h2>2. Information We Collect</h2>
            <p>We collect several types of information from and about users of our Website, including information by which you may be personally identified, such as name, postal address, e-mail address, or telephone number.</p>
          </section>
          <section>
            <h2>3. How We Use Your Information</h2>
            <p>We use information that we collect about you or that you provide to us, including any personal information:</p>
            <ul>
              <li>To present our Website and its contents to you.</li>
              <li>To provide you with information, products, or services that you request from us.</li>
              <li>To fulfill any other purpose for which you provide it.</li>
            </ul>
          </section>
          <section>
            <h2>4. Data Security</h2>
            <p>We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure.</p>
          </section>
        </div>
      </div>
    </Page>
  );
}
