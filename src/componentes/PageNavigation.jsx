import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PageNavigation({ currentPage, totalPages, onPageChange, darkMode }) {
  const goToPrevious = () => {
    if (currentPage > 0) {
      onPageChange(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages - 1) {
      onPageChange(currentPage + 1);
    }
  };

  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === totalPages - 1;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '0',
        left: '0',
        width: '100%',
        zIndex: '100',
        background: darkMode ? '#0f172a' : '#ffffff',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      {/* Botón ‹ Anterior */}
      <motion.button
        onClick={goToPrevious}
        disabled={isFirstPage}
        whileHover={!isFirstPage ? { scale: 1.05 } : {}}
        whileTap={!isFirstPage ? { scale: 0.95 } : {}}
        style={{
          background: 'transparent',
          border: `1px solid ${isFirstPage ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.15)'}`,
          borderRadius: '20px',
          padding: '8px 18px',
          fontSize: '13px',
          color: isFirstPage ? '#aaa' : '#8539a3',
          cursor: isFirstPage ? 'not-allowed' : 'pointer',
          opacity: isFirstPage ? 0.4 : 1,
          transition: 'background 0.15s ease, color 0.15s ease'
        }}
        onMouseEnter={(e) => {
          if (!isFirstPage) e.target.style.background = '#F4F6FB';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'transparent';
        }}
        aria-label="Ir a la sección anterior"
      >
        ‹ Anterior
      </motion.button>

      {/* Puntos de sección - Centro */}
      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        {Array.from({ length: totalPages }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => onPageChange(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            style={{
              width: '7px',
              height: '7px',
              background: index === currentPage ? '#7F77DD' : '#ccc',
              border: 'none',
              borderRadius: '50%',
              cursor: 'pointer',
              transition: 'background 0.15s ease'
            }}
            aria-label={`Ir a sección ${index + 1}`}
            aria-current={index === currentPage ? 'page' : undefined}
            title={`Sección ${index + 1}`}
          />
        ))}
      </div>

      {/* Botón Siguiente › */}
      <motion.button
        onClick={goToNext}
        disabled={isLastPage}
        whileHover={!isLastPage ? { scale: 1.05 } : {}}
        whileTap={!isLastPage ? { scale: 0.95 } : {}}
        style={{
          background: isLastPage ? '#ccc' : '#7F77DD',
          color: 'white',
          border: 'none',
          borderRadius: '20px',
          padding: '8px 20px',
          fontSize: '13px',
          cursor: isLastPage ? 'not-allowed' : 'pointer',
          opacity: isLastPage ? 0.4 : 1,
          transition: 'background 0.15s ease'
        }}
        onMouseEnter={(e) => {
          if (!isLastPage) e.target.style.background = '#534AB7';
        }}
        onMouseLeave={(e) => {
          if (!isLastPage) e.target.style.background = '#7F77DD';
        }}
        aria-label="Ir a la siguiente sección"
      >
        Siguiente ›
      </motion.button>
    </div>
  );
}