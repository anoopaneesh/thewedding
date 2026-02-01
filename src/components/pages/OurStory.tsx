import FlowerDecoration from "../atoms/FlowerDecoration";

const sections = [
  {
    title: "How we met",
    body: "Share how you first crossed paths—a mutual friend, college, work, or a chance encounter. A few sentences that capture the moment and the feeling.",
  },
  {
    title: "Our journey",
    body: "The moments that brought you closer: first date, favourite memories, little things that made you fall for each other. Write from the heart.",
  },
  {
    title: "The beginning of forever",
    body: "How you knew they were the one, the proposal or the decision to get married, and what you’re most looking forward to as you start this new chapter together.",
  },
];

export default function OurStory() {
  return (
    <div className="relative">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-3xl sm:text-4xl font-medium text-center text-[var(--text)]">Our Story</h1>
      <p className="text-center text-[var(--text-muted)] mt-2">How we met & our journey together</p>

      <div className="mt-10 max-w-xl mx-auto space-y-8">
        {sections.map(({ title, body }, i) => (
          <article
            key={title}
            className="bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] p-6 sm:p-8 text-center relative"
          >
            <FlowerDecoration className="absolute top-4 right-4 scale-x-[-1]" size={28} />
            <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2 className="text-xl font-medium text-[var(--text)] mt-2">{title}</h2>
            <p className="text-[var(--text)] mt-4 leading-relaxed">{body}</p>
          </article>
        ))}
      </div>

      <FlowerDecoration className="bottom-0 left-0 mt-12" size={40} />
      <FlowerDecoration className="bottom-0 left-1/2 -translate-x-1/2 mt-12 scale-y-[-1]" size={40} />
      <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-12" size={40} />
    </div>
  );
}
