import Button from "../atoms/Button";
import { VENUES } from "../../constants/venues";
import type { VenueKey, Venue } from "../../constants/venues";
import { LOCATION_PARAM } from "../../constants/venues";

type Props = {
  venueKey: VenueKey;
  venue: Venue;
};

export default function VenueMap({ venueKey, venue }: Props) {
  const otherKey: VenueKey = venueKey === "clt" ? "ekm" : "clt";
  const otherVenue = VENUES[otherKey];

  return (
    <>
      <p className="text-center text-[var(--text-muted)] text-3xl font-bold">{venue.venueName}</p>
      <p className="text-center text-[var(--text-muted)] mt-1 mb-2">{venue.address}</p>
      <p className="text-center font-medium text-[var(--text-muted)] mt-2 mb-6">
        {venue.date} · {venue.time}
      </p>
      <div className="flex justify-center mb-6">
        <Button href={venue.directionsUrl} variant="outline">
          Get directions
        </Button>
      </div>

      <div className="rounded-2xl overflow-hidden border border-[var(--beige)] aspect-video w-full">
        <iframe
          title={`${venue.name} map`}
          src={venue.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[300px]"
        />
      </div>

      <p className="text-sm text-[var(--text-muted)] text-center mt-4">
        Open in{" "}
        <a
          href={venue.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[var(--text)]"
        >
          Google Maps
        </a>{" "}
        for directions.
      </p>

      {/* <div className="text-center mt-8">
        <Button to={`/directions?${LOCATION_PARAM}=${otherKey}`} variant="outline">
          View other venue ({otherVenue.label})
        </Button>
      </div> */}
    </>
  );
}
