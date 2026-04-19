import { useState } from 'react';
import { motion } from 'framer-motion';
import QuizCTA from '../componentes/QuizCTA';
import MicroQuiz from '../componentes/MicroQuiz';

export default function Recommendations({ darkMode, readingTime = 4 }) {
  const [checkedItems, setCheckedItems] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);

  const quizQuestions = [
    {
      question: '¿Cuál es una recomendación importante para mejorar la calidad del sueño?',
      options: ['Usar pantallas antes de dormir', 'Evitar pantallas 1 hora antes de acostarse', 'Aumentar el tiempo en dispositivos', 'Dormir con el móvil'],
      correctAnswer: 1,
      explanation: 'Es recomendable evitar pantallas al menos 1 hora antes de acostarse para mejorar la calidad del sueño, ya que la luz azul interfiere con la melatonina.'
    },
    {
      question: '¿Qué es un espacio libre de tecnología?',
      options: ['Una habitación sin luz', 'Un lugar donde no hay dispositivos (mesa, dormitorio)', 'Un edificio sin electricidad', 'Un parque público'],
      correctAnswer: 1,
      explanation: 'Los espacios libres de tecnología son áreas de la casa donde intencionalmente no hay dispositivos, como la mesa de comedor o el dormitorio.'
    },
    {
      question: '¿Por qué es importante establecer horarios para usar dispositivos?',
      options: ['Para aburrirse más', 'Para tener control sobre el tiempo y evitar adicción', 'No importa', 'Para usar más tiempo'],
      correctAnswer: 1,
      explanation: 'Establecer horarios específicos ayuda a controlar el uso de la tecnología y evita caer en patrones de adicción digital.'
    }
  ];

  const recommendations = [
    {
      id: 1,
      icon: '⏰',
      title: 'Establecer horarios',
      description: 'Definir momentos específicos para usar dispositivos y respetarlos consistentemente.',
    },
    {
      id: 2,
      icon: '🌙',
      title: 'Descanso antes de dormir',
      description: 'Evitar pantallas al menos 1 hora antes de acostarse para mejorar el sueño.',
    },
    {
      id: 3,
      icon: '📚',
      title: 'Tiempo sin pantallas',
      description: 'Dedicar tiempo a leer, jugar al aire libre o actividades familiares presenciales.',
    },
    {
      id: 4,
      icon: '👥',
      title: 'Comunicación abierta',
      description: 'Hablar sobre el uso de tecnología y establecer reglas juntos en familia.',
    },
    {
      id: 5,
      icon: '📱',
      title: 'Uso consciente',
      description: 'Preguntarse siempre: ¿Necesito usar el dispositivo ahora? ¿Para qué?',
    },
    {
      id: 6,
      icon: '🏠',
      title: 'Zonas libres de tecnología',
      description: 'Crear espacios en casa donde los dispositivos no estén presentes (mesa, dormitorio).',
    },
    {
      id: 7,
      icon: '🛡️',
      title: 'Control parental',
      description: 'Utilizar herramientas de control parental apropiadas para la edad de cada miembro.',
    },
  ];

  const toggleItem = (id) => {
    setCheckedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const progress = Math.round((checkedItems.length / recommendations.length) * 100);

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
            Recomendaciones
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
            Lista de verificación para una vida digital saludable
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

        {/* BARRA DE PROGRESO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            border: '1px solid rgba(0,0,0,0.08)',
            padding: '16px 20px',
            marginBottom: '20px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: '#8539a3', fontWeight: '500' }}>
              Tu progreso
            </span>
            <span style={{ fontSize: '11px', color: '#aaa' }}>
              {progress}%
            </span>
          </div>
          <div
            style={{
              height: '4px',
              borderRadius: '2px',
              background: '#eee',
              overflow: 'hidden'
            }}
          >
            <motion.div
              style={{
                height: '100%',
                background: '#7F77DD',
                width: `${progress}%`
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* LISTA DE RECOMENDACIONES */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          {recommendations.map((item, index) => {
            const isChecked = checkedItems.includes(item.id);
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => toggleItem(item.id)}
                style={{
                  background: isChecked ? '#E8F5E9' : '#ffffff',
                  border: isChecked ? '1px solid #4CAF50' : '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '14px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isChecked) {
                    e.currentTarget.style.background = '#F8F7FF';
                    e.currentTarget.style.borderColor = '#AFA9EC';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isChecked) {
                    e.currentTarget.style.background = '#ffffff';
                    e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
                  }
                }}
              >
                {/* Checkbox */}
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: `2px solid ${isChecked ? '#4CAF50' : 'rgba(0,0,0,0.1)'}`,
                    background: isChecked ? '#4CAF50' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.15s ease'
                  }}
                >
                  {isChecked && (
                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                  )}
                </div>

                {/* Contenido */}
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: isChecked ? '#2E7D32' : '#12163A',
                      margin: '0',
                      fontFamily: "'Plus Jakarta Sans', sans-serif"
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '12px',
                      color: isChecked ? '#558B2F' : '#666',
                      lineHeight: '1.55',
                      marginTop: '4px',
                      margin: '0'
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Badge de estado */}
                <div
                  style={{
                    background: isChecked ? '#4CAF50' : '#E0E0E0',
                    color: isChecked ? 'white' : '#666',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '600',
                    flexShrink: 0
                  }}
                >
                  {isChecked ? 'Logrado' : 'Pendiente'}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* MENSAJE DE CUMPLIMIENTO */}
        {checkedItems.length === recommendations.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: '#E8F5E9',
              borderLeft: '4px solid #4CAF50',
              borderRadius: '0 10px 10px 0',
              padding: '16px 20px',
              marginTop: '20px',
              textAlign: 'center'
            }}
          >
            <p
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#2E7D32',
                lineHeight: '1.6',
                margin: '0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
            >
              ✅ ¡Misión cumplida! Ahora estás listo para implementar estos hábitos en tu familia.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}