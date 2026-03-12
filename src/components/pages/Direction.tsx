import { useSearchParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import FlowerDecoration from "../atoms/FlowerDecoration";
import VenueCard from "../venues/VenueCard";
import VenueMap from "../venues/VenueMap";
import { VENUES, LOCATION_PARAM } from "../../constants/venues";
import type { VenueKey } from "../../constants/venues";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Direction() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const locationParam = searchParams.get(LOCATION_PARAM)?.toLowerCase();
  const venueKey: VenueKey | null =
    locationParam === "clt" || locationParam === "ekm" ? locationParam : null;

  const handleSelectVenue = (key: VenueKey) => {
    setSearchParams({ [LOCATION_PARAM]: key });
  };

  return (
    <motion.div
      key={location.pathname + location.search}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      className="relative px-4"
    >
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <motion.h1 variants={itemVariants} className="text-2xl sm:text-3xl font-medium text-center text-[var(--text)]">
        {venueKey ? "Location" : "Locations"}
      </motion.h1>
      <motion.p variants={itemVariants} className="text-center text-[var(--text-muted)] mt-2 mb-8">
        {venueKey ? (VENUES[venueKey].name + " · " + VENUES[venueKey].label) : "Reception venues"}
      </motion.p>

      {venueKey ? (
        <VenueMap venueKey={venueKey} venue={VENUES[venueKey]} />
      ) : (
        <>
          <motion.p variants={itemVariants} className="text-center text-[var(--text-muted)] text-sm mb-6">
            Choose a venue to see map and directions
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <VenueCard venue={VENUES.clt} onSelect={() => handleSelectVenue("clt")} />
            <VenueCard venue={VENUES.ekm} onSelect={() => handleSelectVenue("ekm")} />
          </div>
          <motion.div variants={itemVariants} className="relative w-full flex justify-between mt-12">
            <FlowerDecoration className="static" size={40} />
            <FlowerDecoration className="static scale-x-[-1]" size={40} />
          </motion.div>
        </>
      )}
      {venueKey && (
        <motion.div variants={itemVariants} className="relative w-full flex justify-between mt-12">
          <FlowerDecoration className="static" size={40} />
          <FlowerDecoration className="static scale-x-[-1]" size={40} />
        </motion.div>
      )}
    </motion.div>
  );
}
