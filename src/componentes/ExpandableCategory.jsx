import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function ExpandableCategory({ icon, title, description, details, darkMode }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const iconBgColors = {
    'edit_note': '#E6F1FB',      // Azul suave
    'forum': '#EEEDFE',           // Púrpura suave
    'lightbulb': '#FAEEDA',       // Ámbar suave
  };

  const iconTextColors = {
    'edit_note': 'text-blue-600 dark:text-blue-400',
    'forum': 'text-purple-600 dark:text-purple-400',
    'lightbulb': 'text-amber-600 dark:text-amber-400',
  };

  return (
    <motion.button
      onClick={() => setIsExpanded(!isExpanded)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsExpanded(!isExpanded);
        }
      }}
      className="w-full text-left"
      aria-expanded={isExpanded}
      aria-label={`${title}${isExpanded ? ', expandido' : ''}`}
    >
      {/* CONTENEDOR PRINCIPAL DEL ÍTEM */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border border-slate-200 rounded-3xl px-4 py-3.5 flex items-center gap-3 cursor-pointer transition-all duration-150 hover:bg-purple-50"
        style={{ borderColor: 'rgba(0,0,0,0.08)', marginBottom: '8px' }}
      >
        {/* ÍCONO - 38x38px con fondo suave */}
        <div 
          className="flex-shrink-0 rounded-2xl flex items-center justify-center"
          style={{ 
            width: '38px', 
            height: '38px', 
            backgroundColor: iconBgColors[icon] || '#E6F1FB',
            borderRadius: '10px'
          }}
        >
          <span 
            className={`material-symbols-outlined ${iconTextColors[icon] || 'text-blue-600'}`}
            style={{ fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {icon}
          </span>
        </div>

        {/* TEXTO DEL ÍTEM - Flex 1 */}
        <div className="flex-1">
          <h3 
            className="text-slate-900 m-0"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', fontWeight: '500' }}
          >
            {title}
          </h3>
          <p 
            className="text-slate-600"
            style={{ fontSize: '12px', marginTop: '2px', margin: '0' }}
          >
            {description}
          </p>
        </div>

        {/* CHEVRON - Rotativo */}
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="material-symbols-outlined flex-shrink-0"
          style={{ fontSize: '13px', color: '#aaa', display: 'flex', alignItems: 'center' }}
        >
          expand_more
        </motion.span>
      </motion.div>

      {/* CONTENIDO EXPANDIBLE */}
      <AnimatePresence>
        {isExpanded && details && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-b-3xl border border-t-0 border-slate-200 px-4 py-3"
            style={{ 
              borderColor: 'rgba(0,0,0,0.06)',
              marginTop: '-8px',
              paddingLeft: '16px',
              paddingRight: '16px',
              paddingTop: '12px',
              paddingBottom: '12px'
            }}
          >
            <div className="text-sm leading-relaxed text-slate-700">
              {typeof details === 'string' ? (
                <p style={{ margin: '0' }}>
                  {details}
                </p>
              ) : (
                details
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
