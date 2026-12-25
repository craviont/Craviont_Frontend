import { Page } from "@/components/site/Page";
import { FlowArt } from "@/components/site/FlowArt";
import Closing from "@/components/sections/Closing";
import Engagements from "@/components/sections/Engagements";
import Faq from "@/components/sections/Faq";
import { steps } from "@/content/site";

export default function ProcessPage() {
  return (
    <Page
      path="/process"
      title="How We Work | Craviont"
      description="How a Craviont project runs: discovery, strategy, execution and launch, with fixed-price or dedicated team engagement."
    >
      <section className="t-backend process-hero">
        <div className="wrap page-head">
          <h1 className="display">How a project with us runs</h1>
          <p>Four stages, in order. You know what is happening, what you get from each one, and what comes next.</p>
        </div>
        <FlowArt />
      </section>

      <ol className="wrap stages">
        {steps.map((s) => (
          <li key={s.title}>
            <h2 className="heading">{s.title}</h2>
            <div><p>{s.text}</p><p>{s.detail}</p></div>
            <p className="result"><strong>What you get</strong>{s.result}</p>
          </li>
        ))}
      </ol>

      <Engagements />
      <Faq />
      <Closing />
    </Page>
  );
}
