import { story } from "@/lib/storyContent";

export function NarrativeHero() {
  return (
    <section className="section section--hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="hero-enter hero-enter--1">
        {story.headline}
      </h1>
      <p className="hero-enter hero-enter--2" style={{ maxWidth: "52ch" }}>
        {story.subline}
      </p>
      <div className="scroll-hint hero-enter hero-enter--3" aria-hidden="true">
        <span className="scroll-hint-arrow">↓</span>
        scroll
      </div>
    </section>
  );
}
