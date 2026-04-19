import { useState } from 'react';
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

function App() {
  const [started, setStarted] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const handleStart = () => {
    setStarted(true);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (pages[currentPage]) {
      case 'Cover':
        return <Cover onStart={handleStart} darkMode={darkMode} />;
      case 'Introduction':
        return <Introduction darkMode={darkMode} />;
      case 'Importance':
        return <Importance darkMode={darkMode} />;
      case 'Problems':
        return <Problems darkMode={darkMode} />;
      case 'Recommendations':
        return <Recommendations darkMode={darkMode} />;
      case 'EducationalTools':
        return <EducationalTools darkMode={darkMode} />;
      case 'EducationalVideos':
        return <EducationalVideos darkMode={darkMode} />;
      case 'PracticalActivity':
        return <PracticalActivity darkMode={darkMode} />;
      case 'FamilyCommitment':
        return <FamilyCommitment darkMode={darkMode} />;
      case 'Conclusion':
        return <Conclusion darkMode={darkMode} />;
      default:
        return <Cover onStart={handleStart} darkMode={darkMode} />;
    }
  };

  if (!started) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <div className={`min-h-screen transition-colors ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
            : 'bg-gradient-to-br from-blue-50 via-white to-emerald-50'
        }`}>
          <Cover onStart={handleStart} darkMode={darkMode} />
          
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`fixed bottom-6 right-6 p-3 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 z-40 ${
              darkMode 
                ? 'bg-slate-800 text-amber-400 hover:bg-slate-700' 
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
            title={darkMode ? 'Modo claro' : 'Modo oscuro'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className={`min-h-screen transition-colors pb-32 ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
          : 'bg-gradient-to-br from-blue-50 via-white to-emerald-50'
      }`}>
        <Navbar 
          currentPage={currentPage} 
          totalPages={pages.length} 
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        
        <main className="pt-32 pb-8">
          <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
            <div className={`rounded-3xl p-8 md:p-10 backdrop-blur-sm transition-all ${
              darkMode
                ? 'bg-slate-800/80 border border-slate-700 shadow-2xl'
                : 'bg-white/90 border border-slate-200/50 shadow-xl'
            }`}>
              {renderPage()}
            </div>
          </div>
        </main>

        <PageNavigation 
          currentPage={currentPage} 
          totalPages={pages.length} 
          onPageChange={handlePageChange}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
}

export default App;