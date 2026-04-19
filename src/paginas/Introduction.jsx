import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useState } from 'react';
import FunFactCard from '../componentes/FunFactCard';
import ExpandableCategory from '../componentes/ExpandableCategory';
import ImageCarousel from '../componentes/ImageCarousel';
import MicroQuiz from '../componentes/MicroQuiz';
import QuizCTA from '../componentes/QuizCTA';

export default function Introduction({ darkMode, readingTime = 5 }) {
  const [showQuiz, setShowQuiz] = useState(false);
  const progress = 11; // Sección 2 de 10

  const features = [
    {
      icon: 'edit_note',
      title: 'Trabajo y Estudio',
      description: 'Optimización de tareas y aprendizaje remoto.',
      details: 'La tecnología ha revolucionado cómo trabajamos y estudiamos. Herramientas colaborativas, plataformas de aprendizaje y aplicaciones de productividad nos permiten trabajar desde cualquier lugar.'
    },
    {
      icon: 'forum',
      title: 'Comunicación',
      description: 'Conectando personas sin importar la distancia.',
      details: 'Redes sociales, videollamadas y mensajería instantánea han transformado la forma en que nos comunicamos. Podemos estar conectados con personas en todo el mundo en tiempo real.'
    },
    {
      icon: 'lightbulb',
      title: 'Innovación',
      description: 'Nuevas soluciones para desafíos globales.',
      details: 'La tecnología impulsa la innovación en todos los campos: medicina, educación, energía sostenible y más. Cada día surgen nuevas soluciones a problemas antiguos.'
    },
  ];

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      alt: 'Persona trabajando en computadora',
      caption: 'La tecnología en el entorno laboral y educativo'
    },
    {
      src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Reunión con herramientas digitales',
      caption: 'Uso de plataformas digitales en equipo'
     },
    {
      src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
      alt: 'Tecnología innovadora',
      caption: 'Innovaciones tecnológicas del presente'
    }
  ];

  const quizQuestions = [
    {
      question: '¿Cuál es el porcentaje de interacciones humanas que tienen algún componente tecnológico?',
      options: ['45%', '65%', '85%', '95%'],
      correctAnswer: 2,
      explanation: 'Según el dato presentado, el 85% de las interacciones humanas actuales tienen algún componente tecnológico mediador.'
    },
    {
      question: '¿En cuál de las siguientes áreas ha revolucionado la tecnología el trabajo?',
      options: ['Solo en educación', 'Trabajo y estudio', 'Solo en negocios', 'Ninguna de las anteriores'],
      correctAnswer: 1,
      explanation: 'La tecnología ha revolucionado tanto el trabajo como el estudio, permitiendo trabajo remoto y aprendizaje en línea.'
    },
    {
      question: '¿Qué permite la tecnología en cuanto a la comunicación?',
      options: ['Solo comunicación local', 'Conectar personas sin importar la distancia', 'Comunicación solo escrita', 'Comunicación instantánea solo con amigos'],
      correctAnswer: 1,
      explanation: 'La tecnología nos permite estar conectados con personas en todo el mundo a través de videollamadas, redes sociales y mensajería instantánea.'
    }
  ];

  return (
    <div className="w-full">
      {/* CONTENEDOR CENTRAL 760px */}
      <div className="max-w-[760px] mx-auto px-6 py-6 space-y-7" style={{ paddingBottom: '88px' }}>
        
        {/* ========== 3. BARRA DE PROGRESO ========== */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span className={`text-xs font-black uppercase tracking-wider flex-shrink-0 ${
            darkMode ? 'text-slate-500' : 'text-slate-600'
          }`}>
            Progreso
          </span>

          {/* Barra */}
          <div className="flex-1 h-1.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          {/* Texto */}
          <span className={`text-xs font-bold flex-shrink-0 ${
            darkMode ? 'text-slate-500' : 'text-slate-600'
          }`}>
            2/10 · 11%
          </span>
        </motion.div>

        {/* ========== 4. CABECERA DE SECCIÓN ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2 text-center"
        >
          {/* Título h1 */}
          <h1 className={`text-4xl font-bold leading-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '32px', marginBottom: '6px' }}>
            Introducción
          </h1>

          {/* Subtítulo */}
          <p className={`text-base ${
            darkMode ? 'text-slate-500' : 'text-slate-600'
          }`}
          style={{ marginBottom: '8px' }}>
            La tecnología en nuestra vida diaria
          </p>

          {/* Separador */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 bg-purple-600 mx-auto rounded-full"
            style={{ marginBottom: '8px' }}
          />

          {/* Tiempo de lectura */}
          <div className="flex items-center justify-center gap-2 text-sm" style={{ marginBottom: '24px' }}>
            <Clock size={16} className="text-blue-600" />
            <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{readingTime} minutos de lectura</span>
          </div>
        </motion.div>

        {/* ========== 5. PÁRRAFO INTRODUCTORIO ========== */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className={`text-base leading-7 ${
            darkMode ? 'text-slate-400' : 'text-slate-700'
          }`}
          style={{ fontSize: '15px', lineHeight: '1.75', marginBottom: '24px' }}
        >
          La tecnología no es solo una herramienta, sino un tejido invisible que conecta nuestras acciones cotidianas. 
          Desde el momento en que despertamos hasta que descansamos, está presente facilitando procesos que antes considerábamos complejos.
        </motion.p>

        {/* ========== 6. BANNER "¿SABÍAS QUE?" ========== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-purple-50 dark:bg-slate-800/40 border-l-4 border-purple-600 rounded-lg p-4"
          style={{ marginBottom: '28px', padding: '16px' }}
        >
          {/* Fila superior: ícono + label */}
          <div className="flex items-center gap-2 mb-1.5">
            <span className="material-symbols-outlined text-purple-600" style={{ fontSize: '20px' }}>
              lightbulb
            </span>
            <span className={`text-xs font-black uppercase tracking-wider ${
              darkMode ? 'text-purple-400' : 'text-purple-600'
            }`}>
              ¿Sabías que?
            </span>
          </div>

          {/* Texto debajo */}
          <p className={`text-sm font-semibold ${
            darkMode ? 'text-slate-300' : 'text-purple-900'
          }`}
          style={{ fontSize: '14px', fontWeight: 600, color: '#3C3489', marginTop: '6px' }}>
            El 85% de las interacciones humanas actuales tienen algún componente tecnológico mediador.
          </p>
        </motion.div>

        {/* ========== 7. ETIQUETA "ÁREAS DE IMPACTO" ========== */}
         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.35 }}
           className={`font-medium tracking-wider ${
             darkMode ? 'text-slate-500' : 'text-slate-600'
           }`}
           style={{ marginTop: '32px', marginBottom: '14px', fontSize: '11px', fontWeight: '500', letterSpacing: '0.08em', color: '#888780' }}
         >
           Áreas de impacto
         </motion.div>

         {/* ========== 8. ACORDEONES ========== */}
         <div className="flex flex-col gap-2">
           {features.map((item, idx) => (
             <ExpandableCategory
               key={idx}
               icon={item.icon}
               title={item.title}
               description={item.description}
               details={item.details}
               darkMode={darkMode}
             />
           ))}
         </div>

        {/* ========== 7. ETIQUETA "GALERÍA VISUAL" ========== */}
         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.4 }}
           className={`font-medium tracking-wider ${
             darkMode ? 'text-slate-500' : 'text-slate-600'
           }`}
           style={{ marginTop: '32px', marginBottom: '14px', fontSize: '11px', fontWeight: '500', letterSpacing: '0.08em', color: '#888780' }}
         >
           Galería visual
         </motion.div>

        {/* ========== 9. GALERÍA ========== */}
        <ImageCarousel images={images} darkMode={darkMode} />

         {/* ========== QUIZ ========== */}
         {!showQuiz ? (
           <QuizCTA onQuizClick={() => setShowQuiz(true)} darkMode={darkMode} />
         ) : (
           <MicroQuiz
             questions={quizQuestions}
             darkMode={darkMode}
             title="Quiz - Introducción"
           />
         )}
      </div>
    </div>
  );
}
