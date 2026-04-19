import { motion } from 'framer-motion';
import { useState } from 'react';
import QuizCTA from '../componentes/QuizCTA';
import MicroQuiz from '../componentes/MicroQuiz';

export default function Problems({ darkMode, readingTime = 5 }) {
  const [showQuiz, setShowQuiz] = useState(false);

  const quizQuestions = [
    {
      question: '¿Cuál es uno de los principales problemas del uso excesivo de tecnología?',
      options: ['Mejora de la visión', 'Adicción digital y fatiga visual', 'Aumento de productividad', 'Mejor descanso'],
      correctAnswer: 1,
      explanation: 'La adicción digital y la fatiga visual son problemas significativos causados por el uso excesivo de dispositivos.'
    },
    {
      question: '¿Cómo afecta la luz azul de las pantallas?',
      options: ['Mejora el sueño', 'Altera los ciclos naturales de sueño', 'Fortalece la visión', 'Sin efecto alguno'],
      correctAnswer: 1,
      explanation: 'La luz azul de las pantallas interfiere con la producción de melatonina, alterando los ciclos naturales de sueño.'
    },
    {
      question: '¿Cuál es el primer paso para desarrollar hábitos digitales saludables?',
      options: ['Ignorar el problema', 'Reconocer estos problemas', 'Usar más tecnología', 'No interactuar en línea'],
      correctAnswer: 1,
      explanation: 'Reconocer los problemas es el primer paso fundamental para desarrollar hábitos digitales saludables.'
    }
  ];
  const problems = [
    {
      icon: '⏱️',
      title: 'Adicción digital',
      description: 'Uso excesivo de dispositivos que interfiere con actividades diarias y relaciones personales.',
      severity: 'high',
    },
    {
      icon: '👁️',
      title: 'Fatiga visual',
      description: 'Dolor de ojos, sequedad y visión borrosa por exposición prolongada a pantallas.',
      severity: 'medium',
    },
    {
      icon: '🧠',
      title: 'Alteración del sueño',
      description: 'La luz azul altera los ciclos naturales de sueño y causa problemas de descanso.',
      severity: 'high',
    },
    {
      icon: '❤️',
      title: 'Sedentarismo',
      description: 'Falta de actividad física por tiempo prolongado frente a pantallas.',
      severity: 'high',
    },
    {
      icon: '💬',
      title: 'Aislamiento social',
      description: 'Reducción de interacciones cara a cara con familia y amigos presencialmente.',
      severity: 'medium',
    },
    {
      icon: '🔋',
      title: 'Disminución de productividad',
      description: 'Distracciones constantes que afectan el rendimiento académico y laboral.',
      severity: 'low',
    },
  ];

  const severityStyles = {
    high: {
      bgColor: '#FFE6E6',
      badgeBg: '#ef4444',
      badgeText: 'Alta',
    },
    medium: {
      bgColor: '#FFF5E6',
      badgeBg: '#f59e0b',
      badgeText: 'Media',
    },
    low: {
      bgColor: '#E6F1FF',
      badgeBg: '#3b82f6',
      badgeText: 'Baja',
    },
  };

  return (
    <div className="w-full" style={{ background: darkMode ? '#0f172a' : '#F4F6FB' }}>
      {/* CONTENEDOR CENTRAL 760px */}
      <div className="max-w-[760px] mx-auto px-6 py-6 space-y-7" style={{ paddingBottom: '80px' }}>
        
        {/* CABECERA DE SECCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2 text-center"
        >
          {/* Título h1 - sentence case */}
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '32px',
              fontWeight: '700',
              color: darkMode ? '#ffffff' : '#1e293b',
              marginBottom: '6px',
              margin: '0'
            }}
          >
            Problemas del mal uso
          </h1>

          {/* Subtítulo */}
          <p
            style={{
              fontSize: '16px',
              color: darkMode ? '#8539a3' : '#8539a3',
              marginBottom: '8px',
              margin: '0'
            }}
          >
            Consecuencias de un uso irresponsable
          </p>

          {/* Separador decorativo */}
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
        </motion.div>

        {/* LISTA DE PROBLEMAS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          {problems.map((problem, index) => {
            const styles = severityStyles[problem.severity];
            
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ x: 4 }}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '14px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = styles.bgColor;
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Ícono */}
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: styles.bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '24px'
                  }}
                >
                  {problem.icon}
                </div>

                {/* Contenido */}
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#12163A',
                      margin: '0',
                      fontFamily: "'Plus Jakarta Sans', sans-serif"
                    }}
                  >
                    {problem.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '12px',
                      color: '#666',
                      lineHeight: '1.55',
                      marginTop: '4px',
                      margin: '0'
                    }}
                  >
                    {problem.description}
                  </p>
                </div>

                {/* Badge de severidad */}
                <div
                  style={{
                    background: styles.badgeBg,
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '600',
                    flexShrink: 0
                  }}
                >
                  {styles.badgeText}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BANNER DE ALERTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            background: '#FFEBEE',
            borderLeft: '4px solid #ef4444',
            borderRadius: '0 10px 10px 0',
            padding: '16px 20px',
            marginTop: '20px'
          }}
        >
          <p
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#c62828',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: '0',
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}
          >
             ⚠️ Reconocer estos problemas es el primer paso para desarrollar hábitos digitales saludables y proteger el bienestar de toda la familia.
           </p>
         </motion.div>

         {/* ========== QUIZ ========== */}
         {!showQuiz ? (
           <QuizCTA onQuizClick={() => setShowQuiz(true)} darkMode={darkMode} />
         ) : (
           <MicroQuiz
             questions={quizQuestions}
             darkMode={darkMode}
             title="Quiz - Problemas"
           />
         )}
      </div>
    </div>
  );
}