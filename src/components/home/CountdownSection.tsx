import Countdown from "../atoms/Countdown";
import FlowerDecoration from "../atoms/FlowerDecoration";
import { WEDDING_DATE } from "../../constants/site";

export default function CountdownSection() {
  return (
    <section className="mt-12 py-8 px-6 relative font-body">
      <FlowerDecoration className="absolute top-4 left-4" size={32} />
      <FlowerDecoration className="absolute top-4 right-4 scale-x-[-1]" size={32} />
      <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">
        Countdown to the wedding
      </p>
      <Countdown targetDate={WEDDING_DATE} />
    </section>
  );
}
