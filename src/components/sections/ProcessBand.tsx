import { FlowArt } from "@/components/site/FlowArt";
import { steps } from "@/content/site";

/** Four stages under one drawing: tangled lines sort themselves out and leave as a single bundle. */
export default function ProcessBand() {
  return (
    <div className="band">
      <FlowArt />
      <ol className="wrap band-steps">
        {steps.map((s) => <li key={s.title}><h3 className="title">{s.title}</h3><p>{s.text}</p></li>)}
      </ol>
    </div>
  );
}
