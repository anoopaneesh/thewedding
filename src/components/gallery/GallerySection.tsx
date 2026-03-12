type Props = {
  title: string;
  images: string[];
};

export default function GallerySection({ title, images }: Props) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-medium text-[var(--accent-light)] mb-4 uppercase tracking-wider text-center sm:text-left drop-shadow-sm">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--card-border)] bg-[var(--card-bg)] shadow-lg"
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
