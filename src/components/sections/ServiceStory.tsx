import { useState } from "react";
import { Link } from "wouter";
import { LineArt } from "@/components/site/LineArt";
import { Arrow } from "@/components/site/icons";
import { practices } from "@/content/site";
import { cn } from "@/lib/utils";

/** The five services in one compact panel: open one and the artwork beside it changes. */
export default function ServiceStory() {
  const [active, setActive] = useState(0);

  return (
    <div className="story">
      <div className="story-stage" aria-hidden="true">
        {practices.map((p, i) => (
          <div key={p.slug} className={cn("poster", `t-${p.slug}`, i <= active && "shown", i === active && "on")}>
            <LineArt name={p.slug} manual />
          </div>
        ))}
      </div>
      <ul className="story-list">
        {practices.map((p, i) => (
          <li key={p.slug} className={cn(i === active && "open")}>
            <h3>
              <button type="button" id={`service-${p.slug}`} aria-expanded={i === active} aria-controls={`about-${p.slug}`} onClick={() => setActive(i)}>
                {p.title}
              </button>
            </h3>
            <div className="story-more" id={`about-${p.slug}`} role="region" aria-labelledby={`service-${p.slug}`} inert={i !== active}>
              <div>
                <p>{p.description}</p>
                <Link href={`/services/${p.slug}`} className="link">{`More about ${p.short}`}<Arrow /></Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
