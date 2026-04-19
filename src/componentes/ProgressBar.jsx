import { motion } from 'framer-motion';

export default function ProgressBar({
  current,
  total,
  darkMode,
  showLabel = true,
  showPercentage = true,
  animated = true,
}) {
  const percentage = (current / total) * 100;

  return (
    <motion.div
      initial={animated ? { opacity: 0 } : { opacity: 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`p-4 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}
    >
      {/* Labels */}
      {showLabel && (
        <div className="flex justify-between items-center mb-3">
          <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>
            Tu progreso
          </span>
          <div className="flex items-center gap-2">
            <span className={`font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
              {current} / {total}
            </span>
            {showPercentage && (
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}>
                {Math.round(percentage)}%
              </span>
            )}
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className={`h-3 rounded-full overflow-hidden ${
        darkMode ? 'bg-slate-700' : 'bg-slate-200'
      }`}>
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-400 rounded-full shadow-lg"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* Completion Message */}
      {percentage === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`mt-3 text-center font-medium ${
            darkMode ? 'text-emerald-400' : 'text-emerald-600'
          }`}
        >
          🎉 ¡Completado! Excelente trabajo
        </motion.div>
      )}
    </motion.div>
  );
}
