import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Moon, BookOpen, Users, Smartphone, Home, Wifi } from 'lucide-react';

const recommendations = [
  {
    id: 1,
    icon: Clock,
    title: 'Establecer Horarios',
    description: 'Definir momentos específicos para usar dispositivos y respetarlos.',
  },
  {
    id: 2,
    icon: Moon,
    title: 'Descanso Antes de Dormir',
    description: 'Evitar pantallas al menos 1 hora antes de acostarse.',
  },
  {
    id: 3,
    icon: BookOpen,
    title: 'Tiempo sin Pantallas',
    description: 'Dedicar tiempo a leer, jugar al aire libre o actividades familiares.',
  },
  {
    id: 4,
    icon: Users,
    title: 'Comunicación Abierta',
    description: 'Hablar sobre el uso de tecnología y establecer reglas juntos.',
  },
  {
    id: 5,
    icon: Smartphone,
    title: 'Uso Consciente',
    description: 'Preguntarse siempre: ¿Necesito usar el dispositivo ahora?',
  },
  {
    id: 6,
    icon: Home,
    title: 'Zonas Libres de Tecnología',
    description: 'Crear espacios en casa donde los dispositivos no estén presentes.',
  },
  {
    id: 7,
    icon: Wifi,
    title: 'Control Parental',
    description: 'Utilizar herramientas de control parental apropiadas para la edad.',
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

  const progress = (checkedItems.length / recommendations.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Recomendaciones
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Lista de verificación para una vida digital saludable
        </p>
      </div>

      {/* Progress Bar */}
      <div className={`mb-6 p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}>
        <div className="flex justify-between items-center mb-2">
          <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>
            Tu progreso
          </span>
          <span className={`font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
            {checkedItems.length} / {recommendations.length}
          </span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        {checkedItems.length === recommendations.length && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-emerald-600 dark:text-emerald-400 font-medium mt-2"
          >
            🎉 ¡Excelente! Has completado todas las recomendaciones
          </motion.p>
        )}
      </div>

      <div className="space-y-3">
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
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`rounded-xl p-4 cursor-pointer transition-all ${
                isChecked 
                  ? darkMode 
                    ? 'bg-emerald-900/30 border-2 border-emerald-500' 
                    : 'bg-emerald-50 border-2 border-emerald-500'
                  : darkMode 
                    ? 'bg-slate-800 hover:bg-slate-750' 
                    : 'bg-white hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  isChecked 
                    ? 'bg-emerald-500 text-white' 
                    : darkMode 
                      ? 'bg-slate-700 text-slate-400' 
                      : 'bg-slate-100 text-slate-500'
                }`}>
                  {isChecked ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${isChecked ? 'text-emerald-600 dark:text-emerald-400' : darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm ${isChecked ? 'text-emerald-500 dark:text-emerald-300' : darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}