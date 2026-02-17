import FlowerDecoration from "../atoms/FlowerDecoration";
import Button from "../atoms/Button";

export default function Kalyanam() {
  return (
    <div className="relative">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-3xl sm:text-4xl font-medium text-center text-[var(--text)] animate-fade-in-up">Wedding (Kalyanam)</h1>
      <p className="text-center text-[var(--text-muted)] mt-2 animate-fade-in-up animate-delay-100">We invite you to celebrate with us</p>

      <section className="mt-10 max-w-xl mx-auto space-y-6 text-center animate-fade-in-up animate-delay-200">
        <div className="bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] p-6">
          <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Date & Time</p>
          <p className="text-xl text-[var(--text)] mt-2">Saturday, 15 June 2025</p>
          <p className="text-[var(--text)] mt-1">10:00 AM onwards</p>
        </div>
        <div className="bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] p-6">
          <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Venue</p>
          <p className="text-xl text-[var(--text)] mt-2">Wedding Hall Name</p>
          <p className="text-[var(--text-muted)] mt-1">Address line 1, City – PIN</p>
        </div>
      </section>

      <section className="mt-14 pt-10 border-t border-[var(--beige)] relative">
        <FlowerDecoration className="absolute top-6 left-6" size={36} />
        <FlowerDecoration className="absolute top-6 right-6 scale-x-[-1]" size={36} />
        <div className="bg-[var(--beige)]/40 rounded-2xl p-8 text-center">
          <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Reception</p>
          <h2 className="text-2xl font-medium text-[var(--text)] mt-2">You are cordially invited to the reception</h2>
          <p className="text-[var(--text)] mt-4">Sunday, 16 June 2025 · 6:00 PM onwards</p>
          <p className="text-[var(--text-muted)] mt-2">Reception Venue Name</p>
          <p className="text-[var(--text-muted)]">Address, City – PIN</p>
          <Button to="/directions" variant="outline" className="mt-6">
            Get directions
          </Button>
        </div>
      </section>

      <FlowerDecoration className="bottom-0 left-0 mt-12" size={40} />
      <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-12" size={40} />
    </div>
  );
}
