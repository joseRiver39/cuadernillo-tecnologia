import { motion } from 'framer-motion';

export default function SectionWrapper({
  children,
  title,
  subtitle,
  icon: Icon,
  iconColor = 'blue',
  darkMode,
  maxWidth = 'max-w-full',
  className = '',
}) {
  const colorClasses = {
    blue: { bg: darkMode ? 'bg-blue-900' : 'bg-blue-100', text: darkMode ? 'text-blue-400' : 'text-blue-600' },
    emerald: { bg: darkMode ? 'bg-emerald-900' : 'bg-emerald-100', text: darkMode ? 'text-emerald-400' : 'text-emerald-600' },
    purple: { bg: darkMode ? 'bg-purple-900' : 'bg-purple-100', text: darkMode ? 'text-purple-400' : 'text-purple-600' },
    amber: { bg: darkMode ? 'bg-amber-900' : 'bg-amber-100', text: darkMode ? 'text-amber-400' : 'text-amber-600' },
    rose: { bg: darkMode ? 'bg-rose-900' : 'bg-rose-100', text: darkMode ? 'text-rose-400' : 'text-rose-600' },
    red: { bg: darkMode ? 'bg-red-900' : 'bg-red-100', text: darkMode ? 'text-red-400' : 'text-red-600' },
  };

  const colors = colorClasses[iconColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`w-full mx-auto px-4 md:px-6 ${maxWidth} ${className}`}
    >
      {/* Header Section */}
      <div className="text-center mb-10 md:mb-12">
        {Icon && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 20 }}
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 md:mb-6 ${colors.bg}`}
          >
            <Icon className={`w-8 h-8 ${colors.text}`} />
          </motion.div>
        )}
        
        {title && (
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-3xl md:text-4xl font-bold mb-2 md:mb-3 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}
          >
            {title}
          </motion.h2>
        )}
        
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`text-lg md:text-xl ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Content */}
      <div>
        {children}
      </div>
    </motion.div>
  );
}
