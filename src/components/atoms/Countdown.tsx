import { useState, useEffect } from "react";

type Props = {
  targetDate: string; // ISO date e.g. "2025-06-15T10:00:00"
};

export default function Countdown({ targetDate }: Props) {
  const [diff, setDiff] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const tick = () => {
      const now = Date.now();
      const d = Math.max(0, target - now);
      if (d === 0) {
        setDiff({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setDiff({
        days: Math.floor(d / (1000 * 60 * 60 * 24)),
        hours: Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((d % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((d % (1000 * 60)) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (diff === null) return <div className="text-[var(--text-muted)]">Loading...</div>;

  const units = [
    { value: diff.days, label: "Days" },
    { value: diff.hours, label: "Hours" },
    { value: diff.minutes, label: "Minutes" },
    { value: diff.seconds, label: "Seconds" },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-6 flex-wrap">
      {units.map(({ value, label }) => (
        <div key={label} className="text-center">
          <div className="text-2xl sm:text-3xl font-date mt-5 mb-3 font-medium text-[var(--text)] tabular-nums min-w-[3rem]">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-xs sm:text-sm text-[var(--text-muted)] uppercase tracking-wider mt-1">{label}</div>
        </div>
      ))}
    </div>
  );
}
