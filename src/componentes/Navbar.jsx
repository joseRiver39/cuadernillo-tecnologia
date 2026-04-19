import { Moon, Sun, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ currentPage, totalPages, darkMode, setDarkMode }) {
  const progress = ((currentPage + 1) / totalPages) * 100;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-slate-900' : 'bg-white'} shadow-lg`}
    >
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
              <span className="text-2xl">📚</span>
            </div>
            <div>
              <h1 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'} text-lg`}>
                Cuadernillo Digital
              </h1>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Uso responsable de la tecnología
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-slate-800 text-yellow-400' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className={`text-xs mt-1 text-center ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Sección {currentPage + 1} de {totalPages}
        </p>
      </div>
    </motion.nav>
  );
}