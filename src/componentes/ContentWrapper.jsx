import { motion } from 'framer-motion';

/**
 * ContentWrapper - Contenedor centrado para el contenido de las páginas
 * Proporciona layout consistente, centrado y responsivo
 */
export default function ContentWrapper({
  children,
  darkMode,
  noPadding = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full flex justify-center"
    >
      <div
        className={`w-full max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-12 ${
          !noPadding
            ? `rounded-3xl ${
                darkMode 
                  ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-700' 
                  : 'bg-white/90 backdrop-blur-sm border border-slate-200'
              } shadow-xl`
            : ''
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
