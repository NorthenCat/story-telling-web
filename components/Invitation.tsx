import { story } from "@/lib/storyContent";
import { Reveal } from "./Reveal";

export function Invitation() {
  return (
    <section className="section">
      <Reveal variant="scale">
        <div className="final-cta-wrap">
          <div className="final-cta-inner">
            <h2 className="heading-gradient">{story.closingHeadline}</h2>
            <p>{story.closingBody}</p>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}>
              <a className="btn btn--primary" href={story.secondaryCtaHref}>
                {story.primaryCta} <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--ghost" href={story.secondaryCtaHref}>
                {story.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
