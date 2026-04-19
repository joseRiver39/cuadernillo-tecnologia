import { useState, useEffect, useRef } from 'react';
import Navbar from './componentes/Navbar';
import PageNavigation from './componentes/PageNavigation';
import Cover from './paginas/Cover';
import Introduction from './paginas/Introduction';
import Importance from './paginas/Importance';
import Problems from './paginas/Problems';
import Recommendations from './paginas/Recommendations';
import EducationalTools from './paginas/EducationalTools';
import EducationalVideos from './paginas/EducationalVideos';
import PracticalActivity from './paginas/PracticalActivity';
import FamilyCommitment from './paginas/FamilyCommitment';
import Conclusion from './paginas/Conclusion';

const pages = [
  'Cover',
  'Introduction',
  'Importance',
  'Problems',
  'Recommendations',
  'EducationalTools',
  'EducationalVideos',
  'PracticalActivity',
  'FamilyCommitment',
  'Conclusion',
];

// Tiempo de lectura estimado para cada página (en minutos)
const readingTimes = [0, 5, 6, 5, 4, 7, 8, 6, 5, 4];

function App() {
  const [started, setStarted] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const touchStartRef = useRef(0);

  const handleStart = () => {
    setStarted(true);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Atajos de teclado (← →)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!started || currentPage === 0) return;

      if (e.key === 'ArrowLeft' && currentPage > 0) {
        handlePageChange(currentPage - 1);
      } else if (e.key === 'ArrowRight' && currentPage < pages.length - 1) {
        handlePageChange(currentPage + 1);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage, started]);

  // Soporte para Swipe en móvil
  useEffect(() => {
    const handleTouchStart = (e) => {
      touchStartRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      if (!started || currentPage === 0) return;

      const touchEnd = e.changedTouches[0].clientX;
      const diff = touchStartRef.current - touchEnd;
      const threshold = 50; // Distancia mínima para considerar un swipe

      if (Math.abs(diff) > threshold) {
        if (diff > 0 && currentPage < pages.length - 1) {
          // Swipe a la izquierda = siguiente
          handlePageChange(currentPage + 1);
        } else if (diff < 0 && currentPage > 0) {
          // Swipe a la derecha = anterior
          handlePageChange(currentPage - 1);
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentPage, started]);

  const renderPage = () => {
    switch (pages[currentPage]) {
      case 'Cover':       return <Cover onStart={handleStart} darkMode={darkMode} />;
      case 'Introduction':return (
        <Introduction 
          darkMode={darkMode} 
          currentPage={currentPage}
          totalPages={pages.length}
          onPageChange={handlePageChange}
          readingTime={readingTimes[currentPage]}
        />
      );
      case 'Importance':  return <Importance darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'Problems':    return <Problems darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'Recommendations': return <Recommendations darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'EducationalTools': return <EducationalTools darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'EducationalVideos': return <EducationalVideos darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'PracticalActivity': return <PracticalActivity darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'FamilyCommitment':  return <FamilyCommitment darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      case 'Conclusion':  return <Conclusion darkMode={darkMode} readingTime={readingTimes[currentPage]} />;
      default: return <Cover onStart={handleStart} darkMode={darkMode} />;
    }
  };

  if (!started || currentPage === 0) {
    return (
      <div className={darkMode ? 'dark app-bg-dark' : 'app-bg-light'}>
        <Cover onStart={handleStart} darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
    );
  }

  /* ── PÁGINAS INTERNAS ── */
  return (
    <div className={darkMode ? 'dark app-bg-dark' : 'app-bg-light'}>

      <Navbar
        currentPage={currentPage}
        totalPages={pages.length}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        readingTime={readingTimes[currentPage]}
      />

      {/* Contenedor principal - Ajustado para navbar + barra de progreso */}
      <main 
        className="w-full pt-24 pb-40 flex justify-center px-6 md:px-8"
        role="main"
      >
        <div className="w-full max-w-[720px]">
          {/* Contenedor principal sin glass effect */}
          {renderPage()}
        </div>
      </main>

      <PageNavigation
        currentPage={currentPage}
        totalPages={pages.length}
        onPageChange={handlePageChange}
        darkMode={darkMode}
      />

      {/* Tooltip de navegación por teclado (solo en desktop) */}
      <div className="hidden lg:fixed bottom-20 left-6 text-xs text-slate-500 pointer-events-none">
        <p>← → Navegar</p>
      </div>
    </div>
  );
}

export default App;