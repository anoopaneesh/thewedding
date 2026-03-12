import { useSearchParams } from "react-router-dom";
import FlowerDecoration from "../atoms/FlowerDecoration";
import VenueCard from "../venues/VenueCard";
import VenueMap from "../venues/VenueMap";
import { VENUES, LOCATION_PARAM } from "../../constants/venues";
import type { VenueKey } from "../../constants/venues";

export default function Direction() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locationParam = searchParams.get(LOCATION_PARAM)?.toLowerCase();
  const venueKey: VenueKey | null =
    locationParam === "clt" || locationParam === "ekm" ? locationParam : null;

  const handleSelectVenue = (key: VenueKey) => {
    setSearchParams({ [LOCATION_PARAM]: key });
  };

  return (
    <div className="relative px-4">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-2xl sm:text-3xl font-medium text-center text-[var(--text)]">
        {venueKey ? "Location" : "Locations"}
      </h1>
      <p className="text-center text-[var(--text-muted)] mt-2 mb-8">{venueKey ? (VENUES[venueKey].name + " · " + VENUES[venueKey].label) : "Reception venues"}</p>

      {venueKey ? (
        <VenueMap venueKey={venueKey} venue={VENUES[venueKey]} />
      ) : (
        <>
          <p className="text-center text-[var(--text-muted)] text-sm mb-6">
            Choose a venue to see map and directions
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <VenueCard venue={VENUES.clt} onSelect={() => handleSelectVenue("clt")} />
            <VenueCard venue={VENUES.ekm} onSelect={() => handleSelectVenue("ekm")} />
          </div>
          <FlowerDecoration className="bottom-0 left-0 mt-12" size={40} />
          <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-12" size={40} />
        </>
      )}
      {venueKey && (
        <>
          <FlowerDecoration className="bottom-0 left-0 mt-12" size={40} />
          <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-12" size={40} />
        </>
      )}
    </div>
  );
}
