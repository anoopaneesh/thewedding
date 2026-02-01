import FlowerDecoration from "../atoms/FlowerDecoration";
import Countdown from "../atoms/Countdown";

// Replace with your wedding date (ISO string)
const WEDDING_DATE = "2025-06-15T10:00:00";

export default function Home() {
  return (
    <div className="relative text-center">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <p className="text-sm uppercase tracking-[0.3em] text-[var(--text-muted)] mt-4">Together with their families</p>
      <h1 className="text-4xl sm:text-5xl font-medium text-[var(--text)] mt-2 tracking-tight">
        Groom Name
      </h1>
      <p className="text-2xl sm:text-3xl text-[var(--flower)] font-medium mt-1">&</p>
      <h1 className="text-4xl sm:text-5xl font-medium text-[var(--text)] mt-1 tracking-tight">
        Bride Name
      </h1>
      <p className="text-[var(--text-muted)] mt-6 text-lg">request the pleasure of your company at their wedding</p>

      <section className="mt-12 py-8 px-6 bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)]">
        <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Countdown to the wedding</p>
        <Countdown targetDate={WEDDING_DATE} />
      </section>

      <FlowerDecoration className="bottom-0 left-1/2 -translate-x-1/2 scale-y-[-1]" size={40} />
    </div>
  );
}
