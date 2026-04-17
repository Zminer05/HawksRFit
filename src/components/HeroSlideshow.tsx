import { useEffect, useState } from "react";
import recCenter from "../assets/SlideshowImages/RecCenter.png";
import weightRoom from "../assets/SlideshowImages/WeightRoom.png";
import indoorPool from "../assets/SlideshowImages/IndoorPool.png";
import basketballCourts from "../assets/SlideshowImages/BasketballCourts.png";
import outdoorPool from "../assets/SlideshowImages/OutdoorPool.png";

/**
 * Number of milliseconds between slide changes.
 * Currently set to 1 minute.
 * @type {number}
 */
const SLIDE_INTERVAL_MS = 1 * 60 * 1000;

/**
 * Displays a rotating slideshow banner.
 * @returns {JSX.Element} The HeroSlideshow component
 */
export default function HeroSlideshow() {
  /**
   * Array of slideshow images.
   * @type {string[]}
   */
  const images = [
    recCenter,
    weightRoom,
    indoorPool,
    basketballCourts,
    outdoorPool,
  ];

  /**
   * Tracks the currently displayed image index.
   */
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    /**
     * Advances to the next image in the slideshow.
     */
    const intervalId = window.setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, SLIDE_INTERVAL_MS);

    /**
     * Cleanup function to clear intercal when component unmounts.
     */
    return () => {
      window.clearInterval(intervalId);
    };
  }, [images.length]);

  /**
   * Jumps directly to the selected slide.
   * @param {number} index Index of the image to display
   * @returns {void}
   */
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="mb-8 overflow-hidden rounded-3xl shadow-sm">
      <div className="relative h-[260px] w-full md:h-[360px]">
        {/**
         * Renders all images and controls visibility using opacity.
         */}
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Campus recreation slideshow image ${index + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/**
         * Gradient overlay for improved text readability.
         */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#003057]/75 via-[#003057]/35 to-transparent" />

        {/**
         * Slideshow title overlay.
         */}
        <div className="absolute left-6 top-1/2 max-w-xl -translate-y-1/2 text-white">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            HawksRFit
          </h1>
        </div>

        {/**
         * Navigation dots for manual slide selection.
         */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-3 w-3 rounded-full transition ${
                index === currentIndex
                  ? "bg-white"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
