import { Moon, Sun, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ currentPage, totalPages, darkMode, setDarkMode }) {
  const progress = ((currentPage) / (totalPages - 1)) * 100;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md ${
        darkMode 
          ? 'bg-slate-900/80 border-b border-slate-700' 
          : 'bg-white/80 border-b border-slate-200'
      }`}
    >
      <div className="w-full px-4 md:px-6">
        <div className="max-w-4xl mx-auto py-4">
        {/* Header Top */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo and Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <div className={`p-2.5 rounded-xl ${
              darkMode ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-blue-500 to-blue-600'
            } shadow-lg`}>
              <BookOpen className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className={`font-bold text-lg leading-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Cuadernillo Digital
              </h1>
              <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Uso responsable de la tecnología
              </p>
            </div>
          </motion.div>

          {/* Dark Mode Toggle */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2.5 rounded-xl transition-all ${
              darkMode 
                ? 'bg-slate-800 hover:bg-slate-700 text-amber-400' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className={`h-2 rounded-full overflow-hidden ${
            darkMode ? 'bg-slate-800' : 'bg-slate-200'
          }`}>
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 rounded-full shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <p className={`text-xs font-medium text-center ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Sección {currentPage + 1} de {totalPages}
          </p>
        </div>
        </div>
      </div>
    </motion.nav>
  );
}