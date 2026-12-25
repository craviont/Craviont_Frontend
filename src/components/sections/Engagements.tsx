import { engagements } from "@/content/site";

export default function Engagements() {
  return (
    <section className="section wrap">
      <h2 className="heading">Two ways to hire us</h2>
      <div className="pair">
        {engagements.map((e) => <div key={e.title}><h3 className="title">{e.title}</h3><p>{e.text}</p></div>)}
      </div>
    </section>
  );
}
