import { motion } from 'framer-motion';
import { Lightbulb, Monitor, Wifi } from 'lucide-react';

export default function Introduction({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-blue-900' : 'bg-blue-100'
        }`}>
          <Lightbulb className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Introducción
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          La tecnología en nuestra vida diaria
        </p>
      </div>

      <div className={`rounded-2xl p-6 md:p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-xl`}>
        <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          La tecnología forma parte integral de nuestra vida cotidiana. Desde los teléfonos móviles 
          que usamos para comunicarnos, hasta las computadoras que nos permiten trabajar y aprender, 
          los dispositivos tecnológicos están presentes en cada aspecto de nuestras vidas.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-blue-50'} flex items-center gap-4`}
          >
            <div className={`p-3 rounded-lg ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
              <Monitor className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </div>
            <div>
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Trabajo y Estudio
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Oficina y aulas virtuales
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-emerald-50'} flex items-center gap-4`}
          >
            <div className={`p-3 rounded-lg ${darkMode ? 'bg-emerald-900' : 'bg-emerald-100'}`}>
              <Wifi className={`w-6 h-6 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            </div>
            <div>
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Comunicación
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Conectar con seres queridos
              </p>
            </div>
          </motion.div>
        </div>

        <div className={`mt-6 p-4 rounded-xl ${darkMode ? 'bg-amber-900/30' : 'bg-amber-50'} border-l-4 border-amber-500`}>
          <p className={`text-base ${darkMode ? 'text-amber-200' : 'text-amber-800'}`}>
            <strong>¿Sabías que?</strong> El promedio de tiempo frente a pantallas ha aumentado 
            significativamente en los últimos años, lo que hace fundamental aprender a usar 
            la tecnología de manera responsable.
          </p>
        </div>
      </div>
    </motion.div>
  );
}