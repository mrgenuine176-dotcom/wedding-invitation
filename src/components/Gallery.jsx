import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import photo1 from "../assets/images/photo1.JPG";
import photo2 from "../assets/images/photo2.JPG";
import photo3 from "../assets/images/photo3.JPG";
import photo4 from "../assets/images/photo4.JPG";

const photos = [
  {
    src: photo1,
    alt: "Wedding memory 1",
  },
  {
    src: photo2,
    alt: "Wedding memory 2",
  },
  {
    src: photo3,
    alt: "Wedding memory 3",
  },
  {
    src: photo4,
    alt: "Wedding memory 4",
  },
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isLightboxOpen = selectedIndex !== null;

  function openLightbox(index) {
    setSelectedIndex(index);
  }

  function closeLightbox() {
    setSelectedIndex(null);
  }

  function showPreviousPhoto() {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) {
        return 0;
      }

      return currentIndex === 0
        ? photos.length - 1
        : currentIndex - 1;
    });
  }

  function showNextPhoto() {
    setSelectedIndex((currentIndex) => {
      if (currentIndex === null) {
        return 0;
      }

      return currentIndex === photos.length - 1
        ? 0
        : currentIndex + 1;
    });
  }

  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPreviousPhoto();
      }

      if (event.key === "ArrowRight") {
        showNextPhoto();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen]);

  return (
    <>
      <section className="gallery-section" id="gallery">
        <p className="section-label">Our Memories</p>

        <h2 className="gallery-title">Photo Gallery</h2>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              className="gallery-card"
              key={photo.alt}
              type="button"
              data-aos="zoom-in"
              data-aos-delay={index * 120}
              onClick={() => openLightbox(index)}
              aria-label={`Open ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
              />

              <span className="gallery-overlay">
                View Photo
              </span>
            </button>
          ))}
        </div>
      </section>

      {isLightboxOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery preview"
          onClick={closeLightbox}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <X size={28} />
          </button>

          <button
            className="lightbox-arrow lightbox-previous"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousPhoto();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={34} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].alt}
            />

            <p className="lightbox-counter">
              {selectedIndex + 1} / {photos.length}
            </p>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNextPhoto();
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={34} />
          </button>
        </div>
      )}
    </>
  );
}

export default Gallery;