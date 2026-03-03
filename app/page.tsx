import { Invitation } from "@/components/Invitation";
import { FooterMinimal } from "@/components/FooterMinimal";
import { MethodReveal } from "@/components/MethodReveal";
import { NarrativeHero } from "@/components/NarrativeHero";
import { ProofStory } from "@/components/ProofStory";
import { StoryTension } from "@/components/StoryTension";
import { TransitionDivider } from "@/components/TransitionDivider";

export default function Home() {
  return (
    <main>
      <NarrativeHero />

      <TransitionDivider />

      <StoryTension />

      <TransitionDivider />

      <MethodReveal />

      <TransitionDivider />

      <ProofStory />

      <TransitionDivider />

      <Invitation />

      <FooterMinimal />
    </main>
  );
}
