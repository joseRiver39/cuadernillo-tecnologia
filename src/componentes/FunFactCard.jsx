import { motion } from 'framer-motion';

export default function FunFactCard({ title, description, darkMode, icon = 'lightbulb' }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`border-l-4 border-purple-600 rounded-lg p-4 ${
        darkMode 
          ? 'bg-slate-800/50' 
          : 'bg-purple-50'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Ícono */}
        <span className="material-symbols-outlined text-xl text-purple-600 flex-shrink-0 mt-0.5">
          {icon}
        </span>

        {/* Contenido */}
        <div className="flex-1 space-y-1">
          <span className={`text-xs font-bold tracking-wider uppercase opacity-80 block ${
            darkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {title}
          </span>
          <p className={`text-sm font-bold leading-snug ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
