import FlowerDecoration from "../atoms/FlowerDecoration";
import GallerySection from "../gallery/GallerySection";
import { SAVE_THE_DATE_IMAGES, KALYANAM_IMAGES } from "../../constants/gallery";

export default function Gallery() {
  return (
    <div className="relative px-3">
      <FlowerDecoration className="top-0 left-0" />
      <FlowerDecoration className="top-0 right-0 scale-x-[-1]" />

      <h1 className="text-6xl sm:text-7xl font-script text-center text-[var(--text)] mb-10 drop-shadow-md">
        Gallery
      </h1>

      <GallerySection title="Save the date" images={SAVE_THE_DATE_IMAGES} />
      <div className="flex justify-center my-6">
        <FlowerDecoration size={36} />
      </div>
      <GallerySection title="Kalyanam" images={KALYANAM_IMAGES} />

      <FlowerDecoration className="bottom-0 left-0 mt-8" size={40} />
      <FlowerDecoration className="bottom-0 right-0 scale-x-[-1] mt-8" size={40} />
    </div>
  );
}
