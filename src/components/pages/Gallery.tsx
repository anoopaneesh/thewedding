import FlowerDecoration from "../atoms/FlowerDecoration";

// Placeholder images – replace with your own (e.g. from /public or a CDN)
const SAVE_THE_DATE_IMAGES = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=80",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400&q=80",
];

const KALYANAM_IMAGES = [
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80",
];

function GallerySection({ title, images }: { title: string; images: string[] }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-medium text-[var(--text)] mb-4 uppercase tracking-wider">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="aspect-[4/3] rounded-xl overflow-hidden border border-[var(--beige)] bg-[var(--warm-white)]"
          >
            <img
              src={src}
              alt={`${title} ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Gallery() {
  return (
    <div className="relative">
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-3xl sm:text-4xl font-medium text-center text-[var(--text)] mb-10">Gallery</h1>

      <GallerySection title="Save the date" images={SAVE_THE_DATE_IMAGES} />
      <GallerySection title="Kalyanam" images={KALYANAM_IMAGES} />

      <FlowerDecoration className="bottom-0 left-0 mt-8" size={40} />
    </div>
  );
}
