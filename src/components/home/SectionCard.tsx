import Button from "../atoms/Button";

type Section = {
  to: string;
  title: string;
  quote: string;
  label: string;
  backgroundImage: string;
};

type Props = { section: Section };

export default function SectionCard({ section }: Props) {
  const { to, title, quote, label, backgroundImage } = section;
  return (
    <article
      className="relative py-10 px-6 sm:px-10 bg-cover bg-center overflow-hidden min-h-[200px] flex flex-col justify-center w-full"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-[var(--cream)]/80" aria-hidden />
      <div className="relative z-10">
        <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">{title}</p>
        <p className="text-xl sm:text-2xl font-medium text-[var(--text)] mt-3 italic leading-snug">
          {`"${quote}"`}
        </p>
        <div className="mt-5">
          <Button to={to} variant="outline">
            {label}
          </Button>
        </div>
      </div>
    </article>
  );
}
