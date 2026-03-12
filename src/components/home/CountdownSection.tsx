import Countdown from "../atoms/Countdown";
import FlowerDecoration from "../atoms/FlowerDecoration";
import { WEDDING_DATE } from "../../constants/site";

export default function CountdownSection() {
  return (
    <section className="mt-12 py-8 px-6 relative font-body max-w-xl mx-auto bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl shadow-xl backdrop-blur-sm">
      <FlowerDecoration className="absolute top-4 left-4" size={32} />
      <FlowerDecoration className="absolute top-4 right-4 scale-x-[-1]" size={32} />
      <p className="text-sm uppercase tracking-wider text-[var(--accent-light)] mb-4">
        Countdown to the wedding
      </p>
      <Countdown targetDate={WEDDING_DATE} />
    </section>
  );
}
