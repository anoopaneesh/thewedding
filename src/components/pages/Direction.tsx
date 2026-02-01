import { useSearchParams } from "react-router-dom";
import Button from "../atoms/Button";
import FlowerDecoration from "../atoms/FlowerDecoration";

type VenueKey = "clt" | "ekm";

const VENUES: Record<
  VenueKey,
  {
    name: string;
    label: string;
    address: string;
    date: string;
    time: string;
    mapEmbedUrl: string;
    directionsUrl: string;
  }
> = {
  // Kozhikode – groom's reception (Snehanjali Community Hall)
  clt: {
    name: "Groom's Reception",
    label: "Kozhikode",
    address: "Snehanjali Community Hall, Kozhikode",
    date: "May 10",
    time: "5:30 PM to 9:30 PM",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.229467683385!2d75.78230127532382!3d11.24452305038458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6596b21869439%3A0x743fc19220e9b857!2sSnehanjali%20Community%20Hall!5e0!3m2!1sen!2sin!4v1769963053485!5m2!1sen!2sin",
    directionsUrl: "https://maps.app.goo.gl/BJ9aS5mpaw4t5XUN9",
  },
  // Angamaly – bride's reception (Rainbow Auditorium)
  ekm: {
    name: "Bride's Reception",
    label: "Angamaly",
    address: "Rainbow Auditorium, Angamaly",
    date: "May 11",
    time: "6:00 PM to 10:00 PM",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.68023948068!2d76.3355183813965!3d10.206561203171463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0804446aaf8a5d%3A0xf4e1668faa69df06!2sRainbow%20Auditorium!5e0!3m2!1sen!2sin!4v1769963035901!5m2!1sen!2sin",
    directionsUrl: "https://maps.app.goo.gl/CF8BkzX6CBGeJCDq6",
  },
};

const LOCATION_PARAM = "location";

function VenueCard({
  venue,
  onSelect,
}: {
  venue: (typeof VENUES)[VenueKey];
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full text-left bg-[var(--warm-white)] rounded-2xl border border-[var(--beige)] p-6 hover:border-[var(--accent)] transition-colors"
    >
      <p className="text-sm uppercase tracking-wider text-[var(--text-muted)]">{venue.name}</p>
      <p className="text-xl font-medium text-[var(--text)] mt-2">{venue.label}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">{venue.date} · {venue.time}</p>
      <p className="text-[var(--text-muted)] mt-1 text-sm">{venue.address}</p>
      <p className="text-[var(--flower)] text-sm mt-3">View map & directions →</p>
    </button>
  );
}

function VenueMap({ venueKey, venue }: { venueKey: VenueKey; venue: (typeof VENUES)[VenueKey] }) {
  const otherKey: VenueKey = venueKey === "clt" ? "ekm" : "clt";
  const otherVenue = VENUES[otherKey];

  return (
    <>
      <h2 className="text-xl font-medium text-[var(--text)] text-center">
        {venue.name} · {venue.label}
      </h2>
      <p className="text-center text-[var(--text-muted)] mt-2">{venue.date} · {venue.time}</p>
      <p className="text-center text-[var(--text-muted)] mt-1 mb-6">{venue.address}</p>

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

      <div className="text-center mt-8">
        <Button to={`/directions?${LOCATION_PARAM}=${otherKey}`} variant="outline">
          View other venue ({otherVenue.label})
        </Button>
      </div>
    </>
  );
}

export default function Direction() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locationParam = searchParams.get(LOCATION_PARAM)?.toLowerCase();
  const venueKey: VenueKey | null =
    locationParam === "clt" || locationParam === "ekm" ? locationParam : null;

  const handleSelectVenue = (key: VenueKey) => {
    setSearchParams({ [LOCATION_PARAM]: key });
  };

  return (
    <div className="relative">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-2xl sm:text-3xl font-medium text-center text-[var(--text)]">Locations</h1>
      <p className="text-center text-[var(--text-muted)] mt-2 mb-8">Reception venues</p>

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
