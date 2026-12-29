import { useEffect, useRef, useState } from 'react';

const FARM_PHOTOS = [
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.13 PM.jpeg'),
    title: 'Main Farm Gate & Entrance',
    caption: 'Front gate and main dairy building taking shape.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.13 PM (1).jpeg'),
    title: 'Brickwork & Courtyard',
    caption: 'Inside the farm gate — active masonry and yard setup.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.13 PM (2).jpeg'),
    title: 'Open Dairy Paddock',
    caption: 'Spacious enclosed paddock area under construction.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.14 PM.jpeg'),
    title: 'Boundary Wall Progress',
    caption: 'Perimeter walls built for a clean, secure farm campus.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.14 PM (1).jpeg'),
    title: 'Farm Compound & Greenery',
    caption: 'Surrounding open land and fresh rural air.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.15 PM.jpeg'),
    title: 'Covered Storage & Utility',
    caption: 'Roofed rooms for clean dairy storage and operations.',
  },
  {
    src: encodeURI('/images/farm-carousel/WhatsApp Image 2026-12-29 at 9.17.15 PM (1).jpeg'),
    title: 'Approach Road to Farm',
    caption: 'Direct road connectivity for fast morning deliveries.',
  },
];

function FarmCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);

  const totalSlides = FARM_PHOTOS.length;

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(intervalId);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartXRef.current = null;
  };

  const activePhoto = FARM_PHOTOS[currentIndex];

  return (
    <section
      id="farm-gallery"
      className="farm-gallery-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-heading">
        <span className="section-eyebrow">Under Construction • Live Progress</span>
        <h2>Watch Our Farm Come Alive</h2>
        <p>Real photos from our site as we prepare for launch.</p>
      </div>

      <div
        className="carousel-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={activePhoto.src}
          alt={activePhoto.title}
          className="carousel-main-image"
        />

        <div className="carousel-badge">
          Photo {currentIndex + 1} / {totalSlides}
        </div>

        <button
          type="button"
          className="carousel-nav-btn carousel-nav-prev"
          onClick={goToPrev}
          aria-label="Previous farm photo"
        >
          ‹
        </button>

        <button
          type="button"
          className="carousel-nav-btn carousel-nav-next"
          onClick={goToNext}
          aria-label="Next farm photo"
        >
          ›
        </button>

        <div className="carousel-caption-overlay">
          <strong>{activePhoto.title}</strong>
          <span>{activePhoto.caption}</span>
        </div>
      </div>

      <div className="carousel-thumbs" role="tablist" aria-label="Farm photo thumbnails">
        {FARM_PHOTOS.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`View ${photo.title}`}
            className={`carousel-thumb-btn ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            <img src={photo.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  );
}

export default FarmCarousel;
