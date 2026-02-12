import { HeroSection } from "@/components/sections/home/HeroSection";
import { FeaturesStrip } from "@/components/sections/home/FeaturesStrip";
import { AboutPreviewSection } from "@/components/sections/home/AboutPreviewSection";
import { GallerySection } from "@/components/sections/home/GallerySection";
import { QuickContactSection } from "@/components/sections/home/QuickContactSection";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <HeroSection />
      <FeaturesStrip />
      <AboutPreviewSection />
      <GallerySection />
      <QuickContactSection />
    </div>
  );
}

