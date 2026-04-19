import { motion } from 'framer-motion';
import { useState } from 'react';
import QuizCTA from '../componentes/QuizCTA';
import MicroQuiz from '../componentes/MicroQuiz';

export default function Importance({ darkMode, readingTime = 6 }) {
  const [showQuiz, setShowQuiz] = useState(false);

  const quizQuestions = [
    {
      question: '¿Cuál es uno de los beneficios principales de la tecnología en la educación?',
      options: ['Limitar el acceso a información', 'Acceso a cursos ilimitados en cualquier momento', 'Reducir la comunicación', 'Aumentar las tareas'],
      correctAnswer: 1,
      explanation: 'La tecnología proporciona acceso a cursos, tutoriales y recursos educativos ilimitados en cualquier momento y lugar.'
    },
    {
      question: '¿Cómo fortalece la tecnología los vínculos familiares?',
      options: ['Eliminando la comunicación', 'Permitiendo conexión con familiares a distancia', 'Reduciendo el contacto', 'Solo para trabajo'],
      correctAnswer: 1,
      explanation: 'La tecnología permite conectar con familiares y amigos sin importar la distancia, fortaleciendo los vínculos emocionales.'
    },
    {
      question: '¿Cuál es un aspecto importante del uso responsable de la tecnología?',
      options: ['Usarla sin límites', 'Potenciar capacidades y mejorar calidad de vida', 'Ignorar la seguridad', 'No aprovecharla'],
      correctAnswer: 1,
      explanation: 'Un uso responsable de la tecnología potencia nuestras capacidades y mejora significativamente nuestra calidad de vida.'
    }
  ];
  const importanceItems = [
    {
      icon: '🧠',
      title: 'Aprendizaje continuo',
      description: 'Acceso a cursos, tutoriales y recursos educativos ilimitados en cualquier momento.',
      bgColor: '#E6F1FB',
    },
    {
      icon: '💚',
      title: 'Bienestar emocional',
      description: 'Conexión con familiares y amigos, especialmente a distancia, fortaleciendo vínculos.',
      bgColor: '#E1F5EE',
    },
    {
      icon: '👥',
      title: 'Trabajo colaborativo',
      description: 'Herramientas para trabajar en equipo sin importar la ubicación geográfica.',
      bgColor: '#EEEDFE',
    },
    {
      icon: '🌐',
      title: 'Acceso a información',
      description: 'Bibliotecas digitales, noticias y conocimiento al alcance de todos instantáneamente.',
      bgColor: '#FAEEDA',
    },
    {
      icon: '⚡',
      title: 'Productividad',
      description: 'Automatización de tareas y mejor gestión del tiempo para enfocarse en lo importante.',
      bgColor: '#E1F5EE',
    },
    {
      icon: '🔐',
      title: 'Seguridad',
      description: 'Sistemas de monitoreo y alertas para proteger a la familia en línea.',
      bgColor: '#FBEAF0',
    },
  ];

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
            Importancia de la tecnología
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
            Beneficios de un uso responsable de la tecnología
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

        {/* GRID DE TARJETAS - 3 columnas en desktop */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            '@media (max-width: 640px)': {
              gridTemplateColumns: 'repeat(2, 1fr)'
            },
            '@media (max-width: 400px)': {
              gridTemplateColumns: '1fr'
            }
          }}
          className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-3"
        >
          {importanceItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.02 }}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '14px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F8F7FF';
                e.currentTarget.style.borderColor = '#AFA9EC';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
              }}
            >
              {/* Ícono - 40×40px */}
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: item.bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '24px',
                  marginBottom: '4px'
                }}
              >
                {item.icon}
              </div>

              {/* Título - sentence case */}
              <h3
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#12163A',
                  margin: '0',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                {item.title}
              </h3>

              {/* Descripción */}
              <p
                style={{
                  fontSize: '12px',
                  color: '#666',
                  lineHeight: '1.55',
                  marginTop: '4px',
                  margin: '0'
                }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* BLOQUE DE CITA FINAL */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            background: '#EEEDFE',
            borderLeft: '4px solid #7F77DD',
            borderRadius: '0 10px 10px 0',
            padding: '16px 20px',
            marginTop: '20px'
          }}
        >
          <p
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#3C3489',
              lineHeight: '1.6',
             textAlign: 'left',
             margin: '0',
             fontFamily: "'Plus Jakarta Sans', sans-serif"
           }}
         >
           Un uso responsable de la tecnología potencia nuestras capacidades y mejora nuestra calidad de vida
         </p>
       </motion.div>

       {/* ========== QUIZ ========== */}
       {!showQuiz ? (
         <QuizCTA onQuizClick={() => setShowQuiz(true)} darkMode={darkMode} />
       ) : (
         <MicroQuiz
           questions={quizQuestions}
           darkMode={darkMode}
           title="Quiz - Importancia"
         />
       )}
      </div>
    </div>
  );
}