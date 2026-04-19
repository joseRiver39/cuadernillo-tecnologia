import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  darkMode,
  onClick,
  hoverable = true,
  animated = true,
  delay = 0,
  ...props
}) {
  const baseClasses = `rounded-[1.5rem] transition-all duration-500 overflow-hidden border ${
    darkMode 
      ? 'bg-slate-800/60 border-slate-700/50 text-slate-100' 
      : 'bg-white/80 border-slate-100/50 text-slate-800'
  } ${hoverable ? (darkMode ? 'hover:bg-slate-800 hover:shadow-2xl hover:border-slate-600' : 'hover:shadow-2xl hover:border-white') : ''} shadow-lg backdrop-blur-md`;

  const animationProps = animated ? {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: 'easeOut' },
    whileHover: hoverable ? { y: -8, scale: 1.01 } : {},
  } : {};

  return (
    <motion.div
      {...animationProps}
      className={`${baseClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
