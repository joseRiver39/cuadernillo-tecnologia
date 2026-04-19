import { motion } from 'framer-motion';
import { PartyPopper, Sparkles, Lightbulb, Heart, Trophy } from 'lucide-react';

export default function Conclusion({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-emerald-900' : 'bg-emerald-100'
        }`}>
          <PartyPopper className={`w-8 h-8 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Conclusión
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          El camino hacia una vida digital saludable
        </p>
      </div>

      <div className={`rounded-3xl p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl`}>
        {/* Main Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 mb-4">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            ¡Felicidades por completar el cuadernillo!
          </h3>
          <p className={`text-lg ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Ahora tienes las herramientas necesarias para usar la tecnología de manera 
            responsable y crear hábitos digitales saludables en tu familia.
          </p>
        </motion.div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-slate-700' : 'bg-blue-50'}`}>
            <Lightbulb className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Conocimiento
            </p>
          </div>
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-slate-700' : 'bg-emerald-50'}`}>
            <Heart className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-rose-400' : 'text-rose-500'}`} />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Compromiso
            </p>
          </div>
          <div className={`p-4 rounded-xl text-center ${darkMode ? 'bg-slate-700' : 'bg-purple-50'}`}>
            <Trophy className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-amber-400' : 'text-amber-500'}`} />
            <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Acción
            </p>
          </div>
        </motion.div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`p-6 rounded-xl text-center ${darkMode ? 'bg-gradient-to-r from-emerald-900 to-cyan-900' : 'bg-gradient-to-r from-emerald-50 to-cyan-50'}`}
        >
          <p className={`text-lg ${darkMode ? 'text-white' : 'text-slate-700'}`}>
            <strong>Recuerda:</strong> La tecnología es una herramienta poderosa que puede 
            mejorar nuestras vidas cuando la usamos de manera consciente y equilibrada. 
            <span className="block mt-2">¡Gracias por ser parte del cambio! 🌟</span>
          </p>
        </motion.div>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            Material educativo creado por <strong className={darkMode ? 'text-white' : 'text-slate-800'}>José Antonio Rivera Urbina</strong>
          </p>
          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
            UNAD - 2026
          </p>
        </motion.div>
      </div>

      {/* Celebration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-8"
      >
        <p className="text-4xl">🎉 📱 💻 🌐 ✨</p>
      </motion.div>
    </motion.div>
  );
}