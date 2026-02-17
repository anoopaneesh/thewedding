type Props = {
  title: string;
  images: string[];
};

export default function GallerySection({ title, images }: Props) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-medium text-[var(--text)] mb-4 uppercase tracking-wider">
        {title}
      </h2>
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
