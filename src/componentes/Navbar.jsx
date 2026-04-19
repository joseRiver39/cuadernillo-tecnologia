import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ currentPage, totalPages, darkMode, setDarkMode, readingTime = 5 }) {
  // Títulos de las secciones
  const sectionTitles = [
    '',
    'Introducción',
    'Importancia de la tecnología',
    'Problemas',
    'Recomendaciones',
    'Herramientas',
    'Videos',
    'Actividad',
    'Compromiso',
    'Conclusión',
  ];

  const sectionTitle = sectionTitles[currentPage] || '';

  return (
    <motion.nav 
      initial={{ y: -56 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'sticky',
        top: '0',
        zIndex: '100',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        background: darkMode ? '#0f172a' : '#ffffff',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        transition: 'background-color 0.3s ease'
      }}
    >
      {/* ZONA IZQUIERDA - Avatar TG + "TechGuide" + "DIGITAL" */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0
        }}
      >
        {/* Avatar TG - 32×32px, border-radius 8px, fondo #7F77DD */}
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: '#7F77DD',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '11px',
            fontWeight: 'bold',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          TG
        </div>

        {/* TechGuide + DIGITAL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              fontWeight: '500',
              color: darkMode ? '#ffffff' : '#1e293b',
              lineHeight: 1
            }}
          >
            TechGuide
          </span>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '10px',
              color: '#8539a3',
              letterSpacing: '0.05em',
              lineHeight: 1
            }}
          >
            DIGITAL
          </span>
        </div>
      </motion.div>

      {/* ZONA CENTRAL - Nombre de sección */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {sectionTitle && (
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              fontWeight: '500',
              color: '#0050d5'
            }}
          >
            {sectionTitle}
          </span>
        )}
      </motion.div>

      {/* ZONA DERECHA - Tiempo + Botón dark mode */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
          paddingRight: '0'
        }}
      >
        {/* Tiempo de lectura - "⏱ 5 min" */}
        {readingTime > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: '#8539a3',
              fontWeight: '500'
            }}
          >
            <span>⏱</span>
            <span>{readingTime} min</span>
          </div>
        )}

        {/* Botón dark mode - 32×32px, border-radius 50%, background #F4F6FB */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setDarkMode(!darkMode)}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: '#F4F6FB',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = '#E8EAEF'}
          onMouseLeave={(e) => e.target.style.background = '#F4F6FB'}
          aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          type="button"
        >
          {darkMode ? (
            <Sun size={18} style={{ color: '#7F77DD' }} />
          ) : (
            <Moon size={18} style={{ color: '#7F77DD' }} />
          )}
        </motion.button>
      </motion.div>
    </motion.nav>
  );
}