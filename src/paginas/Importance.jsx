import { motion } from 'framer-motion';
import { Brain, Heart, Users, Globe, Clock, Shield, Sparkles } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';
import Card from '../componentes/Card';

const importanceItems = [
  {
    icon: Brain,
    title: 'Aprendizaje Continuo',
    description: 'Acceso a cursos, tutoriales y recursos educativos ilimitados en cualquier momento.',
    color: 'blue',
  },
  {
    icon: Heart,
    title: 'Bienestar Emotional',
    description: 'Conexión con familiares y amigos, especialmente a distancia, fortaleciendo vínculos.',
    color: 'emerald',
  },
  {
    icon: Users,
    title: 'Trabajo Colaborativo',
    description: 'Herramientas para trabajar en equipo sin importar la ubicación geográfica.',
    color: 'purple',
  },
  {
    icon: Globe,
    title: 'Acceso a Información',
    description: 'Bibliotecas digitales, noticias y conocimiento al alcance de todos instantáneamente.',
    color: 'orange',
  },
  {
    icon: Clock,
    title: 'Productividad',
    description: 'Automatización de tareas y mejor gestión del tiempo para enfocarse en lo importante.',
    color: 'cyan',
  },
  {
    icon: Shield,
    title: 'Seguridad',
    description: 'Sistemas de monitoreo y alertas para proteger a la familia en línea.',
    color: 'rose',
  },
];

const colorClasses = {
  blue: { bg: 'bg-blue-100 dark:bg-blue-900', text: 'text-blue-600 dark:text-blue-400' },
  emerald: { bg: 'bg-emerald-100 dark:bg-emerald-900', text: 'text-emerald-600 dark:text-emerald-400' },
  purple: { bg: 'bg-purple-100 dark:bg-purple-900', text: 'text-purple-600 dark:text-purple-400' },
  orange: { bg: 'bg-orange-100 dark:bg-orange-900', text: 'text-orange-600 dark:text-orange-400' },
  cyan: { bg: 'bg-cyan-100 dark:bg-cyan-900', text: 'text-cyan-600 dark:text-cyan-400' },
  rose: { bg: 'bg-rose-100 dark:bg-rose-900', text: 'text-rose-600 dark:text-rose-400' },
};

export default function Importance({ darkMode }) {
  return (
    <SectionWrapper
      title="Importancia de la Tecnología"
      subtitle="Beneficios de un uso responsable de la tecnología"
      darkMode={darkMode}
    >
      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
      >
        {importanceItems.map((item, index) => {
          const Icon = item.icon;
          const colors = colorClasses[item.color];
          
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className={`rounded-2xl p-6 shadow-lg transition-all cursor-pointer ${
                darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:shadow-xl'
              }`}
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${colors.bg} mb-4`}
              >
                <Icon className={`w-7 h-7 ${colors.text}`} />
              </motion.div>
              
              <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {item.title}
              </h3>
              
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className={`mt-8 p-6 md:p-8 rounded-2xl text-center ${
          darkMode 
            ? 'bg-gradient-to-r from-blue-900/50 to-emerald-900/50 border border-blue-800' 
            : 'bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200'
        }`}
      >
        <motion.div
          className="mb-4"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className={`w-8 h-8 mx-auto ${
            darkMode ? 'text-yellow-400' : 'text-yellow-500'
          }`} />
        </motion.div>
        <p className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Un uso responsable de la tecnología potencia nuestras capacidades y mejora nuestra calidad de vida
        </p>
      </motion.div>
    </SectionWrapper>
  );
}