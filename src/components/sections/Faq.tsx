import { faqs } from "@/content/site";

export default function Faq() {
  return (
    <section className="section wrap split" id="faq">
      <h2 className="heading">Questions we are often asked</h2>
      <div className="faq">
        {faqs.map((f, i) => (
          <details key={f.question} name="faq" open={i === 0}>
            <summary>{f.question}<i aria-hidden="true" /></summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
