import { motion } from "framer-motion";
import type { Venue } from "../../constants/venues";

type Props = {
  venue: Venue;
  onSelect: () => void;
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function VenueCard({ venue, onSelect }: Props) {
  return (
    <motion.button
      variants={itemVariants}
      type="button"
      onClick={onSelect}
      className="w-full text-left transition-colors duration-500 bg-[var(--card-bg)] rounded-3xl border border-[var(--card-border)] p-6 hover:border-[var(--accent)] shadow-xl backdrop-blur-sm"
    >
      <p className="text-sm uppercase tracking-wider text-[var(--accent-light)]">{venue.name}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">
        <span className="font-bold text-[var(--accent-light)]">{venue.date}</span> · {venue.time}
      </p>
      <p className="text-2xl font-medium text-[var(--text)] mt-3">{venue.label}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">{venue.address}</p>

      <div className="mt-6 flex justify-center">
        <span className="inline-flex items-center justify-center text-white px-6 py-2 rounded-full  transition-all duration-200 bg-(--accent) hover:bg-(--accent-dark) text-sm font-bold w-full sm:w-auto">
          View Location
        </span>
      </div>
    </motion.button>
  );
}
