import type { Venue } from "../../constants/venues";

type Props = {
  venue: Venue;
  onSelect: () => void;
};

export default function VenueCard({ venue, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full text-left bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] p-6 hover:border-[var(--accent)] transition-colors"
    >
      <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">{venue.name}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">
        <span className="font-bold">{venue.date}</span> · {venue.time}
      </p>
      <p className="text-xl font-medium text-[var(--text)] mt-2">{venue.label}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">{venue.address}</p>
      <p className="text-[var(--flower)] text-sm font-medium mt-3">View map & directions →</p>
    </button>
  );
}
