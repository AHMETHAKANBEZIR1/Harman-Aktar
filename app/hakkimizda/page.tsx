import { StorySection } from "@/components/sections/about/StorySection";
import { ValuesGrid } from "@/components/sections/about/ValuesGrid";
import { ExperienceSection } from "@/components/sections/about/ExperienceSection";

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <StorySection />
      <ValuesGrid />
      <ExperienceSection />
    </div>
  );
}
