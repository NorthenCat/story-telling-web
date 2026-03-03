import { story } from "@/lib/storyContent";
import { Reveal } from "./Reveal";

export function MethodReveal() {
  return (
    <section className="section" aria-labelledby="method-heading">
      <h2 id="method-heading" className="sr-only">
        Pendekatan kami
      </h2>

      {story.methodIntro.map((text, i) => (
        <Reveal key={text} delay={i * 120}>
          <p>{text}</p>
        </Reveal>
      ))}

      <div className="pillars">
        {story.pillars.map((pillar, i) => (
          <Reveal variant="scale" delay={i * 140} key={pillar.title}>
            <div className="pillar">
              <span className="pillar-number">0{i + 1}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
