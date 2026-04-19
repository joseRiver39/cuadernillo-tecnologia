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
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-50"
    >
      <div className={`backdrop-blur-md border-t ${
        darkMode 
          ? 'bg-slate-900/80 border-slate-700' 
          : 'bg-white/80 border-slate-200'
      }`}>
        <div className="w-full px-4 md:px-6">
          <div className="max-w-4xl mx-auto py-5">
            <div className="flex justify-between items-center gap-4">
            {/* Previous Button */}
            <motion.button
              onClick={goToPrevious}
              disabled={isFirstPage}
              whileHover={!isFirstPage ? { scale: 1.05, x: -4 } : {}}
              whileTap={!isFirstPage ? { scale: 0.95 } : {}}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                isFirstPage
                  ? 'opacity-40 cursor-not-allowed'
                  : darkMode
                    ? 'bg-slate-800 text-white hover:bg-slate-700 shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-md'
              }`}
            >
              <ChevronLeft size={20} />
              <span className="hidden sm:inline">Anterior</span>
            </motion.button>

            {/* Progress Dots */}
            <motion.div 
              className="flex gap-2 flex-wrap justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {Array.from({ length: totalPages }).map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => onPageChange(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`rounded-full transition-all ${
                    index === currentPage
                      ? 'w-4 h-4 bg-gradient-to-r from-blue-500 to-emerald-500 shadow-lg'
                      : darkMode
                        ? 'w-3 h-3 bg-slate-600 hover:bg-slate-500'
                        : 'w-3 h-3 bg-slate-300 hover:bg-slate-400'
                  }`}
                  title={`Ir a sección ${index + 1}`}
                />
              ))}
            </motion.div>

            {/* Next Button */}
            <motion.button
              onClick={goToNext}
              disabled={isLastPage}
              whileHover={!isLastPage ? { scale: 1.05, x: 4 } : {}}
              whileTap={!isLastPage ? { scale: 0.95 } : {}}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all ${
                isLastPage
                  ? 'opacity-40 cursor-not-allowed'
                  : darkMode
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600 shadow-lg'
                    : 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:from-blue-600 hover:to-emerald-600 shadow-md'
              }`}
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight size={20} />
            </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}