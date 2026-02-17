import FlowerDecoration from "../atoms/FlowerDecoration";
import { HeroSection, WeddingDateBlock, CountdownSection, SectionCard } from "../home";
import { HOME_SECTIONS } from "../../constants/site";

export default function Home() {
  return (
    <div className="relative text-center font-script">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <HeroSection />
      <WeddingDateBlock />

      <CountdownSection />

      <section className="mt-14 space-y-0 text-center relative w-screen left-1/2 -translate-x-1/2 sm:w-full sm:left-auto sm:translate-x-0">
        {HOME_SECTIONS.map((section) => (
          <SectionCard key={section.to} section={section} />
        ))}
      </section>

      <FlowerDecoration className="bottom-0 left-0 mt-14" size={40} />
      <FlowerDecoration className="bottom-0 left-1/2 -translate-x-1/2 scale-y-[-1] mt-14" size={40} />
      <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-14" size={40} />
    </div>
  );
}
