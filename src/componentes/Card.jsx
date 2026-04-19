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
  const baseClasses = `rounded-2xl transition-all duration-300 ${
    darkMode ? 'bg-slate-800' : 'bg-white'
  } ${hoverable ? (darkMode ? 'hover:bg-slate-750' : 'hover:shadow-xl') : ''} shadow-lg`;

  const animationProps = animated ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5 },
    whileHover: hoverable ? { y: -4 } : {},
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
