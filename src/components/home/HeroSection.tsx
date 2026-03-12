import { WEDDING_DATE_DISPLAY } from "../../constants/site";
import ringImage from "../../assets/close.jpg";

export default function HeroSection() {
  return (
    <div className="relative mt-8 mx-auto w-full max-w-[320px] aspect-[3/4] rounded-t-full border border-[var(--accent)] flex flex-col items-center justify-end pb-8">
      {/* Dark/colored background placeholder for the actual image */}
      <div className="absolute inset-x-2 inset-y-2 rounded-t-full bg-[var(--card-bg)] blur-xs overflow-hidden z-0 flex items-center justify-center">
        <img src={ringImage} alt="Wedding Rings" className="w-[calc(100% + 400px)] h-auto  object-cover opacity-80" />
      </div>

      {/* Text overlay */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">
        <p className="text-xs sm:text-sm text-[var(--accent-light)] uppercase tracking-widest mb-1 font-sans font-light drop-shadow-md">
          The Wedding of
        </p>
        <h1 className="font-script text-6xl sm:text-7xl text-[var(--text)] mb-3 leading-none drop-shadow-lg">
          Kajal <span className="font-serif italic text-3xl mx-1 text-[var(--accent)]">&</span> Abhishek
        </h1>
        <div className="w-full flex items-center justify-center gap-4">
          <div className="h-px bg-[var(--accent)] flex-1 shadow-[0_1px_3px_rgba(0,0,0,0.8)] opacity-50" />
          <p className="font-sans text-xs tracking-[0.2em] font-medium text-[var(--accent-light)] whitespace-nowrap drop-shadow-md relative -bottom-0.5">
            {WEDDING_DATE_DISPLAY}
          </p>
          <div className="h-px bg-[var(--accent)] flex-1 shadow-[0_1px_3px_rgba(0,0,0,0.8)] opacity-50" />
        </div>
      </div>
    </div>
  );
}
