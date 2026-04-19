import { motion } from 'framer-motion';

export default function QuizCTA({ onQuizClick, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      style={{
        background: darkMode ? '#1a1f35' : '#ffffff',
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: '14px',
        padding: '24px 20px',
        maxWidth: '560px',
        margin: '32px auto 0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
        textAlign: 'center'
      }}
    >
      {/* ÍCONO */}
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: darkMode ? '#2d2a42' : '#EEEDFE',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px'
        }}
      >
        ✏️
      </div>

      {/* TEXTO PRINCIPAL */}
      <p
        style={{
          fontSize: '15px',
          fontWeight: '600',
          color: darkMode ? '#ffffff' : '#12163A',
          margin: '0',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        ¿Listo para poner a prueba lo que aprendiste?
      </p>

      {/* TEXTO SECUNDARIO */}
      <p
        style={{
          fontSize: '13px',
          color: darkMode ? '#999' : '#666',
          margin: '4px 0 0 0',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        3 preguntas · ~1 min
      </p>

      {/* BOTÓN PRINCIPAL */}
      <motion.button
        onClick={onQuizClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          background: '#7F77DD',
          color: '#ffffff',
          border: 'none',
          borderRadius: '20px',
          padding: '10px 28px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'background 0.15s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          marginTop: '4px'
        }}
        onMouseEnter={(e) => (e.target.style.background = '#534AB7')}
        onMouseLeave={(e) => (e.target.style.background = '#7F77DD')}
      >
        <span>✏️</span>
        Realizar quiz
      </motion.button>

      {/* ENLACE "Omitir por ahora" */}
      <motion.button
        onClick={() => {}}
        style={{
          fontSize: '12px',
          color: darkMode ? '#999' : '#aaa',
          textDecoration: 'underline',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          transition: 'color 0.15s ease',
          padding: '0',
          marginTop: '2px'
        }}
        onMouseEnter={(e) => (e.target.style.color = darkMode ? '#ccc' : '#666')}
        onMouseLeave={(e) => (e.target.style.color = darkMode ? '#999' : '#aaa')}
      >
        Omitir por ahora
      </motion.button>
    </motion.div>
  );
}
