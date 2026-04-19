import { motion } from 'framer-motion';
import { AlertTriangle, Eye, Clock, Brain, Heart, MessageCircle, Battery, AlertCircle } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';

const problems = [
  {
    icon: Clock,
    title: 'Adicción Digital',
    description: 'Uso excesivo de dispositivos que interfiere con actividades diarias y relaciones personales.',
    severity: 'high',
  },
  {
    icon: Eye,
    title: 'Fatiga Visual',
    description: 'Dolor de ojos, sequedad y visión borrosa por exposición prolongada a pantallas.',
    severity: 'medium',
  },
  {
    icon: Brain,
    title: 'Alteración del Sueño',
    description: 'La luz azul altera los ciclos naturales de sueño y causa problemas de descanso.',
    severity: 'high',
  },
  {
    icon: Heart,
    title: 'Sedentarismo',
    description: 'Falta de actividad física por tiempo prolongado frente a pantallas.',
    severity: 'high',
  },
  {
    icon: MessageCircle,
    title: 'Aislamiento Social',
    description: 'Reducción de interacciones cara a cara con familia y amigos presencialmente.',
    severity: 'medium',
  },
  {
    icon: Battery,
    title: 'Disminución de Productividad',
    description: 'Distracciones constantes que afectan el rendimiento académico y laboral.',
    severity: 'low',
  },
];

const severityColors = {
  high: 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 border-red-300 dark:border-red-700',
  medium: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-700',
  low: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-700',
};

const severityBadge = {
  high: 'bg-red-500 text-white',
  medium: 'bg-amber-500 text-white',
  low: 'bg-blue-500 text-white',
};

const severityLabel = {
  high: 'Alto',
  medium: 'Medio',
  low: 'Bajo',
};

export default function Problems({ darkMode }) {
  return (
    <SectionWrapper
      title="Problemas del Mal Uso"
      subtitle="Consecuencias de un uso irresponsable de la tecnología"
      icon={AlertTriangle}
      iconColor="red"
      darkMode={darkMode}
    >
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
      >
        {problems.map((problem, index) => {
          const Icon = problem.icon;
          const severityClass = severityColors[problem.severity];
          const badgeClass = severityBadge[problem.severity];
          
          return (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.01, x: 4 }}
              className={`rounded-2xl p-5 md:p-6 flex items-start gap-4 border-l-4 transition-all cursor-pointer ${
                severityClass
              } ${darkMode ? 'bg-slate-800 border-opacity-50' : ''}`}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className={`flex-shrink-0 p-3 rounded-lg ${
                  darkMode ? 'bg-slate-700' : 'bg-white'
                }`}
              >
                <Icon className="w-6 h-6" />
              </motion.div>
              
              <div className="flex-1">
                <h3 className={`font-bold text-lg mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {problem.title}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {problem.description}
                </p>
              </div>
              
              <motion.span
                whileHover={{ scale: 1.1 }}
                className={`text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0 ${badgeClass}`}
              >
                {severityLabel[problem.severity]}
              </motion.span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Warning Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className={`mt-8 p-6 md:p-8 rounded-2xl border-2 ${
          darkMode 
            ? 'bg-slate-800 border-red-700' 
            : 'bg-red-50 border-red-300'
        }`}
      >
        <div className="flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <AlertCircle className={`w-6 h-6 flex-shrink-0 ${
              darkMode ? 'text-red-400' : 'text-red-600'
            }`} />
          </motion.div>
          <p className={`text-lg ${darkMode ? 'text-red-300' : 'text-red-700'}`}>
            <strong>Importante:</strong> Reconocer estos problemas es el primer paso para desarrollar hábitos digitales saludables 
            y proteger el bienestar de toda la familia.
          </p>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}