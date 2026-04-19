import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';

export default function ImageCarousel({ images, darkMode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const touchStartRef = useRef(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStartRef.current - touchEnd;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
  };

  const handleImageError = (index) => {
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  const ImagePlaceholder = () => (
    <div className="w-full h-full bg-slate-200 dark:bg-slate-700 flex flex-col items-center justify-center rounded-lg">
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#888"
        strokeWidth="1.5"
        className="mb-2"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <p style={{ fontSize: '12px', color: '#888', marginTop: '8px' }}>
        Imagen no disponible
      </p>
    </div>
  );

  return (
    <div className="w-full space-y-3">
      {/* Carousel Container - Altura fija 260px */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-lg"
        style={{ height: '260px' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Images */}
        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {imageErrors[currentIndex] ? (
              <ImagePlaceholder />
            ) : (
              <motion.img
                key={currentIndex}
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                onError={() => handleImageError(currentIndex)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '10px' }}
              />
            )}
          </AnimatePresence>

          {/* Navigation Arrows - Solo mostrar si hay más de una imagen */}
          {images.length > 1 && (
            <>
              {/* Botón Anterior - Oculto en primer slide */}
              {currentIndex > 0 && (
                <motion.button
                  onClick={goToPrevious}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute z-10 flex items-center justify-center"
                  style={{
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '34px',
                    height: '34px',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                  aria-label="Imagen anterior"
                >
                  ‹
                </motion.button>
              )}

              {/* Botón Siguiente - Oculto en último slide */}
              {currentIndex < images.length - 1 && (
                <motion.button
                  onClick={goToNext}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute z-10 flex items-center justify-center"
                  style={{
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '34px',
                    height: '34px',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                  aria-label="Siguiente imagen"
                >
                  ›
                </motion.button>
              )}
            </>
          )}
        </div>
      </motion.div>

      {/* Dots Indicator - Centrados bajo la imagen */}
      {images.length > 1 && (
        <div className="flex justify-center gap-1.5" style={{ marginTop: '8px' }}>
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              style={{
                width: index === currentIndex ? '18px' : '6px',
                height: '6px',
                borderRadius: index === currentIndex ? '3px' : '50%',
                background: index === currentIndex ? '#7F77DD' : '#ccc',
                border: 'none',
                cursor: 'pointer',
                transition: 'width 0.2s ease'
              }}
              aria-label={`Ir a imagen ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
            />
          ))}
        </div>
      )}

      {/* Caption - Pie de foto */}
      {images[currentIndex].caption && (
        <motion.div
          key={`caption-${currentIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginTop: '8px',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#0050d5' }}>
              Figura {currentIndex + 1}:
            </span>
            <span style={{ fontSize: '13px', color: '#8539a3' }}>
              {images[currentIndex].caption}
            </span>
          </div>
          <span style={{ fontSize: '12px', color: '#aaa', flexShrink: 0 }}>
            {currentIndex + 1}/{images.length}
          </span>
        </motion.div>
      )}
    </div>
  );
}
