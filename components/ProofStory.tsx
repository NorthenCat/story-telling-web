import { story } from "@/lib/storyContent";
import { AnimatedCounter } from "./AnimatedCounter";
import { Reveal } from "./Reveal";

export function ProofStory() {
  return (
    <section className="section" aria-labelledby="proof-heading">
      <h2 id="proof-heading" className="sr-only">
        Bukti nyata
      </h2>

      {story.proofNarrative.map((text, i) => (
        <Reveal key={text} delay={i * 120}>
          <p>{text}</p>
        </Reveal>
      ))}

      <div className="metrics-grid">
        {story.metrics.map((m, i) => (
          <Reveal variant="scale" delay={i * 150} key={m.label}>
            <div className="metric-card">
              <div className="metric-value">
                {m.countTo != null ? (
                  <AnimatedCounter
                    end={m.countTo}
                    decimals={m.countTo % 1 !== 0 ? 1 : 0}
                    suffix={m.suffix}
                  />
                ) : (
                  m.value
                )}
              </div>
              <div className="metric-label">{m.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
