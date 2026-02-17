import { WEDDING_DATE_DISPLAY } from "../../constants/site";

export default function WeddingDateBlock() {
  return (
    <div className="flex flex-col items-center mt-8">
      <div className="w-28 h-px bg-[var(--text-muted)]" aria-hidden />
      <p className="font-date text-4xl sm:text-5xl text-[var(--text)] mt-4 tracking-tight">
        {WEDDING_DATE_DISPLAY}
      </p>
    </div>
  );
}
