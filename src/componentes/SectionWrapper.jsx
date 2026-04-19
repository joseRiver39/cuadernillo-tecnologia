import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function SectionWrapper({
  children,
  title,
  subtitle,
  icon: Icon,
  iconColor = 'blue',
  darkMode,
  maxWidth = 'max-w-full',
  className = '',
  readingTime = null,
}) {
  const colorClasses = {
    blue:    { bg: 'from-blue-500 to-blue-600',    lightBg: 'bg-blue-50',    text: 'text-blue-600',    glow: 'shadow-blue-500/20' },
    emerald: { bg: 'from-emerald-500 to-emerald-600', lightBg: 'bg-emerald-50', text: 'text-emerald-600', glow: 'shadow-emerald-500/20' },
    purple:  { bg: 'from-purple-500 to-purple-600', lightBg: 'bg-purple-50',  text: 'text-purple-600', glow: 'shadow-purple-500/20' },
    amber:   { bg: 'from-amber-500 to-amber-600', lightBg: 'bg-amber-50',   text: 'text-amber-600',  glow: 'shadow-amber-500/20' },
    rose:    { bg: 'from-rose-500 to-rose-600',    lightBg: 'bg-rose-50',    text: 'text-rose-600',    glow: 'shadow-rose-500/20' },
    red:     { bg: 'from-red-500 to-red-600',     lightBg: 'bg-red-50',     text: 'text-red-600',     glow: 'shadow-red-500/20' },
  };

  const colors = colorClasses[iconColor];
  const GRAD = 'linear-gradient(135deg, #0050d5 0%, #8539a3 100%)';

  return (
    <div className="w-full" style={{ background: darkMode ? '#0f172a' : '#F4F6FB', paddingTop: '24px', paddingBottom: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`max-w-[760px] mx-auto px-6 ${maxWidth} ${className}`}
      >
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 space-y-2">
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '32px',
                fontWeight: '700',
                color: darkMode ? '#ffffff' : '#1e293b',
                marginBottom: '6px',
                margin: '0'
              }}
            >
              {title}
            </motion.h2>
          )}
          
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                fontSize: '16px',
                color: '#8539a3',
                marginBottom: '8px',
                margin: '0'
              }}
            >
              {subtitle}
            </motion.p>
          )}

          {/* Separator line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              width: '40px',
              height: '3px',
              background: '#7F77DD',
              borderRadius: '2px',
              display: 'block',
              margin: '6px auto 20px auto'
            }}
          />

          {/* Reading Time Badge */}
          {readingTime && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium`}
              style={{
                background: darkMode ? 'rgba(59, 130, 246, 0.1)' : '#E0E7FF',
                color: darkMode ? '#93C5FD' : '#3730A3',
                border: `1px solid ${darkMode ? 'rgba(59, 130, 246, 0.3)' : '#C7D2FE'}`
              }}
            >
              <Clock size={16} />
              <span>{readingTime} minutos de lectura</span>
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
