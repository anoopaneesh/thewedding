import Button from "../atoms/Button";
import FlowerDecoration from "../atoms/FlowerDecoration";

// Replace with your venue's Google Maps embed URL or place ID
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.524660678!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1234567890";

// Replace with Google Maps "Get directions" link for your venue
const GET_DIRECTIONS_LINK = "https://www.google.com/maps/dir//Your+Venue+Address+City";

export default function Direction() {
  return (
    <div className="relative">
      <FlowerDecoration className="top-0 left-0" />

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <Button to="/">Home</Button>
        <Button href={GET_DIRECTIONS_LINK} variant="outline">
          Get directions
        </Button>
      </div>

      <h1 className="text-2xl sm:text-3xl font-medium text-center text-[var(--text)]">Location</h1>
      <p className="text-center text-[var(--text-muted)] mt-2 mb-6">Wedding venue address</p>

      <div className="rounded-2xl overflow-hidden border border-[var(--beige)] aspect-video w-full">
        <iframe
          title="Wedding venue map"
          src={MAP_EMBED_URL}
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
          href={GET_DIRECTIONS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[var(--text)]"
        >
          Google Maps
        </a>{" "}
        for directions.
      </p>
    </div>
  );
}
