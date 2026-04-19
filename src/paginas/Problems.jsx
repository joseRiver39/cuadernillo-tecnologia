import { motion } from 'framer-motion';
import { AlertTriangle, Eye, Clock, Brain, Heart, WifiOff, MessageCircle, Battery } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Adicción Digital',
    description: 'Uso excesivo de dispositivos que interfiere con actividades diarias.',
    severity: 'high',
  },
  {
    icon: Eye,
    title: 'Fatiga Visual',
    description: 'Dolor de ojos, sequedad y visión borrosa por pantallas.',
    severity: 'medium',
  },
  {
    icon: Brain,
    title: 'Alteración del Sueño',
    description: 'La luz azul altera los ciclos de sueño y descanso.',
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
    description: 'Reducción de interacciones cara a cara con familia y amigos.',
    severity: 'medium',
  },
  {
    icon: Battery,
    title: 'Disminución de Productividad',
    description: 'Distracciones constantes que afectan el rendimiento.',
    severity: 'low',
  },
];

const severityColors = {
  high: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
  medium: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
  low: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
};

export default function Problems({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-red-900' : 'bg-red-100'
        }`}>
          <AlertTriangle className={`w-8 h-8 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Problemas del Mal Uso
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Consecuencias de un uso irresponsable de la tecnología
        </p>
      </div>

      <div className="space-y-4">
        {problems.map((problem, index) => {
          const Icon = problem.icon;
          const severityClass = severityColors[problem.severity];
          
          return (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`rounded-xl p-4 md:p-5 flex items-start gap-4 border-l-4 ${severityClass}`}
            >
              <div className={`flex-shrink-0 p-2 rounded-lg ${
                darkMode ? 'bg-slate-700' : 'bg-white'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className={`font-bold text-lg mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {problem.title}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {problem.description}
                </p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                problem.severity === 'high' 
                  ? 'bg-red-500 text-white' 
                  : problem.severity === 'medium'
                    ? 'bg-amber-500 text-white'
                    : 'bg-blue-500 text-white'
              }`}>
                {problem.severity === 'high' ? 'Alto' : problem.severity === 'medium' ? 'Medio' : 'Bajo'}
              </span>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className={`mt-8 p-6 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-red-50'} border border-red-200 dark:border-red-800`}
      >
        <p className={`text-center ${darkMode ? 'text-red-300' : 'text-red-700'}`}>
          ⚠️ <strong>Importante:</strong> Reconocer estos problemas es el primer paso para desarrollar hábitos digitales saludables.
        </p>
      </motion.div>
    </motion.div>
  );
}