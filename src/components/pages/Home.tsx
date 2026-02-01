import FlowerDecoration from "../atoms/FlowerDecoration";
import Countdown from "../atoms/Countdown";
import Button from "../atoms/Button";

// Replace with your wedding date (ISO string)
const WEDDING_DATE = "2026-05-08T10:00:00";

const SECTIONS = [
  {
    to: "/our-story",
    title: "Our Story",
    quote: "Every love story is beautiful, but ours is our favourite.",
    label: "Read our story",
    backgroundImage: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
  },
  {
    to: "/marriage",
    title: "Marriage",
    quote: "Two souls with but a single thought, two hearts that beat as one.",
    label: "Wedding details",
    backgroundImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    to: "/gallery",
    title: "Gallery",
    quote: "In the end, it’s not the years in your life that count. It’s the life in your years.",
    label: "View gallery",
    backgroundImage: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
  },
] as const;

export default function Home() {
  return (
    <div className="relative text-center">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <p className="text-sm uppercase tracking-[0.3em] text-[var(--text-muted)] mt-4">Together with their families</p>
      <h1 className="text-4xl sm:text-5xl font-medium text-[var(--text)] mt-2 tracking-tight">
        Abhishek
      </h1>
      <p className="text-2xl sm:text-3xl text-[var(--flower)] font-medium mt-1">&</p>
      <h1 className="text-4xl sm:text-5xl font-medium text-[var(--text)] mt-1 tracking-tight">
        Kajal
      </h1>
      <p className="text-[var(--text-muted)] mt-6 text-lg">request the pleasure of your company at their wedding</p>

      <section className="mt-12 py-8 px-6 bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] relative">
        <FlowerDecoration className="absolute top-4 left-4" size={32} />
        <FlowerDecoration className="absolute top-4 right-4 scale-x-[-1]" size={32} />
        <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">Countdown to the wedding</p>
        <Countdown targetDate={WEDDING_DATE} />
      </section>

      <section className="mt-14 space-y-0 text-center relative w-screen left-1/2 -translate-x-1/2 sm:w-full sm:left-auto sm:translate-x-0">
        {SECTIONS.map(({ to, title, quote, label, backgroundImage }) => (
          <article
            key={to}
            className="relative py-10 px-6 sm:px-10 bg-cover bg-center overflow-hidden min-h-[200px] flex flex-col justify-center sm:rounded-xl w-full"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-[var(--cream)]/80" aria-hidden />
            <div className="relative z-10">
              <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">{title}</p>
              <p className="text-xl sm:text-2xl font-medium text-[var(--text)] mt-3 italic leading-snug">
                “{quote}”
              </p>
              <div className="mt-5">
                <Button to={to} variant="outline">
                  {label}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <FlowerDecoration className="bottom-0 left-0 mt-14" size={40} />
      <FlowerDecoration className="bottom-0 left-1/2 -translate-x-1/2 scale-y-[-1] mt-14" size={40} />
      <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-14" size={40} />
    </div>
  );
}
