import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

export default function Cover({ onStart, darkMode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`max-w-2xl w-full ${
          darkMode ? 'bg-slate-800/95' : 'bg-white/95'
        } backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 text-center relative overflow-hidden border ${
          darkMode ? 'border-slate-700' : 'border-slate-100'
        }`}
      >
        {/* Decorative top bar */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Animated floating elements */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />

        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            initial={{ y: -30, opacity: 0, scale: 0.5 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-500 via-emerald-500 to-purple-500 shadow-2xl">
              <motion.span
                className="text-6xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                📱
              </motion.span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className={`text-4xl md:text-5xl font-bold mb-4 leading-tight ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}
          >
            Uso responsable de la{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 font-extrabold">
              tecnología
            </span>
            {' '}en el hogar
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className={`text-lg md:text-xl mb-8 leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Guía educativa interactiva para familias hacia una vida digital saludable y equilibrada
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-3 mb-8 md:gap-4"
          >
            {[
              { icon: '🎯', label: 'Práctico' },
              { icon: '📚', label: 'Educativo' },
              { icon: '👨‍👩‍👧‍👦', label: 'Familiar' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.7 + i * 0.1, type: 'spring' }}
                className={`p-3 rounded-2xl ${
                  darkMode ? 'bg-slate-700' : 'bg-slate-100'
                }`}
              >
                <p className="text-2xl mb-1">{feature.icon}</p>
                <p className={`text-xs font-semibold ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>{feature.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Author Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className={`mb-8 p-4 rounded-2xl backdrop-blur-sm border ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600' 
                : 'bg-slate-100/50 border-slate-200'
            }`}
          >
            <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              José Antonio Rivera Urbina
            </p>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              UNAD - 2026
            </p>
          </motion.div>

          {/* Start Button */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <Sparkles className="w-5 h-5 group-hover:animate-spin" />
            <span>Comenzar viaje</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </motion.button>

          {/* Info */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className={`mt-6 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}
          >
            <Zap className="w-4 h-4 inline mr-1" />
            Explora temas, completa actividades y aprende en familia
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}