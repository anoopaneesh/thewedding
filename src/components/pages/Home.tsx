import FlowerDecoration from "../atoms/FlowerDecoration";
import Button from "../atoms/Button";
import { HeroSection, CountdownSection, SectionCard } from "../home";
import { HOME_SECTIONS } from "../../constants/site";

export default function Home() {
  return (
    <div className="relative text-center font-script">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <HeroSection />

      <CountdownSection />

      <section className="mt-14 max-w-xl mx-auto space-y-6 px-4 text-center font-sans">
        <div className="bg-[var(--card-bg)] rounded-3xl border border-[var(--card-border)] p-6 z-10 relative shadow-xl backdrop-blur-sm">
          <p className="text-sm uppercase tracking-wider text-[var(--accent-light)]">Date & Time</p>
          <p className="text-2xl font-medium text-[var(--text)] mt-3">Friday, 08 May 2026</p>
          <p className="text-[var(--text-muted)] mt-1">7:30 AM to 8:30 AM</p>
        </div>
        <div className="bg-[var(--card-bg)] rounded-3xl border border-[var(--card-border)] p-6 z-10 relative shadow-xl backdrop-blur-sm">
          <p className="text-sm uppercase tracking-wider text-[var(--accent-light)]">Venue</p>
          <p className="text-2xl font-medium text-[var(--text)] mt-3">Guruvayur Temple</p>
          <p className="text-[var(--text-muted)] mt-1">Guruvayur, Kerala</p>
        </div>
      </section>

      <section className="mt-14 relative px-4 max-w-xl mx-auto font-sans">
        <FlowerDecoration className="absolute top-6 left-6" size={36} />
        <FlowerDecoration className="absolute top-6 right-6 scale-x-[-1]" size={36} />
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 text-center relative z-10 shadow-xl backdrop-blur-sm">
          <p className="text-sm uppercase tracking-wider text-[var(--accent-light)]">Reception</p>
          <h2 className="text-3xl font-script text-[var(--text)] mt-3">Join us for the reception</h2>
          <Button to="/directions" variant="primary" className="mt-8 font-sans w-full sm:w-auto">
            View Venues & Directions
          </Button>
        </div>
      </section>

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
