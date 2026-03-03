import { story } from "@/lib/storyContent";
import { Reveal } from "./Reveal";

export function StoryTension() {
  return (
    <section className="section" aria-labelledby="tension-heading">
      <h2 id="tension-heading" className="sr-only">
        Masalah yang sering terlewat
      </h2>

      <Reveal variant="blur">
        <p className="text-bright" style={{ fontSize: "clamp(1.35rem, 3.5vw, 1.65rem)", fontWeight: 500 }}>
          {story.tensionOpener}
        </p>
      </Reveal>

      {story.tensionParagraphs.map((text, i) => (
        <Reveal key={text} delay={i * 120}>
          <p>{text}</p>
        </Reveal>
      ))}

      <Reveal delay={story.tensionParagraphs.length * 120}>
        <p style={{ color: "var(--accent-light)", fontWeight: 500 }}>
          <em>{story.tensionPunch}</em>
        </p>
      </Reveal>

      <Reveal variant="blur" delay={story.tensionParagraphs.length * 120 + 150}>
        <div className="quote-block">
          <p>&ldquo;{story.quote}&rdquo;</p>
        </div>
      </Reveal>
    </section>
  );
}
