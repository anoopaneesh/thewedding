import { motion } from "framer-motion";
// import Button from "../atoms/Button";
import type { Venue } from "../../constants/venues";

type Props = {
  venueKey?: string;
  venue: Venue;
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function VenueMap({ venue }: Props) {

  return (
    <>
      <motion.p variants={itemVariants} className="text-center text-[var(--text)] text-3xl font-bold">{venue.venueName}</motion.p>
      <motion.p variants={itemVariants} className="text-center text-[var(--accent-light)] mt-1 mb-2">{venue.address}</motion.p>
      <motion.p variants={itemVariants} className="text-center font-medium text-[var(--text-muted)] mt-2 mb-6">
        {venue.date} · {venue.time}
      </motion.p>
      <motion.div variants={itemVariants} className="flex justify-center mb-6">
        <a href={venue.directionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
          <span className="inline-flex items-center justify-center text-white px-6 py-2 rounded-full  transition-all duration-200 bg-(--accent) hover:bg-(--accent-dark) text-sm font-bold w-full sm:w-auto">
            View Location
          </span>
        </a>
      </motion.div>

      <motion.div variants={itemVariants} className="rounded-3xl overflow-hidden border border-[var(--card-border)] aspect-video w-full shadow-lg">
        <iframe
          title={`${venue.name} map`}
          src={venue.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, filter: " invert(92%) contrast(88%)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[300px]"

        />
      </motion.div>

      <motion.p variants={itemVariants} className="text-sm text-[var(--text-muted)] text-center mt-4">
        Open in{" "}
        <a
          href={venue.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] underline hover:text-[var(--accent-light)]"
        >
          Google Maps
        </a>{" "}
        for directions.
      </motion.p>
    </>
  );
}
