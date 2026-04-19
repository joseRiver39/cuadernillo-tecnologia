import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Moon, BookOpen, Users, Smartphone, Home, Wifi, Target } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';
import ProgressBar from '../componentes/ProgressBar';

const recommendations = [
  {
    id: 1,
    icon: Clock,
    title: 'Establecer Horarios',
    description: 'Definir momentos específicos para usar dispositivos y respetarlos consistentemente.',
  },
  {
    id: 2,
    icon: Moon,
    title: 'Descanso Antes de Dormir',
    description: 'Evitar pantallas al menos 1 hora antes de acostarse para mejorar el sueño.',
  },
  {
    id: 3,
    icon: BookOpen,
    title: 'Tiempo sin Pantallas',
    description: 'Dedicar tiempo a leer, jugar al aire libre o actividades familiares presenciales.',
  },
  {
    id: 4,
    icon: Users,
    title: 'Comunicación Abierta',
    description: 'Hablar sobre el uso de tecnología y establecer reglas juntos en familia.',
  },
  {
    id: 5,
    icon: Smartphone,
    title: 'Uso Consciente',
    description: 'Preguntarse siempre: ¿Necesito usar el dispositivo ahora? ¿Para qué?',
  },
  {
    id: 6,
    icon: Home,
    title: 'Zonas Libres de Tecnología',
    description: 'Crear espacios en casa donde los dispositivos no estén presentes (mesa, dormitorio).',
  },
  {
    id: 7,
    icon: Wifi,
    title: 'Control Parental',
    description: 'Utilizar herramientas de control parental apropiadas para la edad de cada miembro.',
  },
];

export default function Recommendations({ darkMode }) {
  const [checkedItems, setCheckedItems] = useState([]);

  const toggleItem = (id) => {
    setCheckedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <SectionWrapper
      title="Recomendaciones"
      subtitle="Lista de verificación para una vida digital saludable"
      icon={Target}
      iconColor="emerald"
      darkMode={darkMode}
    >
      {/* Progress Bar */}
      <ProgressBar 
        current={checkedItems.length} 
        total={recommendations.length}
        darkMode={darkMode}
        showLabel={true}
        showPercentage={true}
        animated={true}
      />

      {/* Recommendations List */}
      <motion.div
        className="space-y-3 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.2 }}
      >
        {recommendations.map((item, index) => {
          const Icon = item.icon;
          const isChecked = checkedItems.includes(item.id);
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleItem(item.id)}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-2xl p-5 md:p-6 cursor-pointer transition-all border-2 ${
                isChecked 
                  ? darkMode 
                    ? 'bg-emerald-900/30 border-emerald-500 shadow-lg shadow-emerald-500/20' 
                    : 'bg-emerald-50 border-emerald-500 shadow-lg shadow-emerald-500/10'
                  : darkMode 
                    ? 'bg-slate-800 border-slate-700 hover:border-slate-600' 
                    : 'bg-white border-slate-200 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Checkbox */}
                <motion.div
                  animate={isChecked ? { scale: 1.1 } : { scale: 1 }}
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-all ${
                    isChecked 
                      ? 'bg-emerald-500 text-white shadow-lg scale-110' 
                      : darkMode 
                        ? 'bg-slate-700 text-slate-400 hover:bg-slate-600' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {isChecked ? (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <Check className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className={`font-bold text-lg transition-colors ${
                    isChecked 
                      ? darkMode ? 'text-emerald-400' : 'text-emerald-600' 
                      : darkMode ? 'text-white' : 'text-slate-800'
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm transition-colors ${
                    isChecked 
                      ? darkMode ? 'text-emerald-300' : 'text-emerald-700' 
                      : darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Completion Message */}
      {checkedItems.length === recommendations.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`mt-8 p-6 rounded-2xl text-center ${
            darkMode 
              ? 'bg-gradient-to-r from-emerald-900 to-cyan-900 border border-emerald-800' 
              : 'bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-300'
          }`}
        >
          <motion.p
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`text-2xl mb-2`}
          >
            🎉
          </motion.p>
          <p className={`text-lg font-bold ${
            darkMode ? 'text-emerald-400' : 'text-emerald-600'
          }`}>
            ¡Excelente! Has completado todas las recomendaciones
          </p>
          <p className={`text-sm mt-2 ${
            darkMode ? 'text-emerald-300' : 'text-emerald-700'
          }`}>
            Ahora estás listo para implementar estos hábitos en tu familia
          </p>
        </motion.div>
      )}
    </SectionWrapper>
  );
}