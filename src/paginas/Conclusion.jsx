import { motion } from 'framer-motion';
import { PartyPopper, Sparkles, Lightbulb, Heart, Trophy, Zap, Star } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';

export default function Conclusion({ darkMode }) {
  return (
    <SectionWrapper
      title="Conclusión"
      subtitle="El camino hacia una vida digital saludable"
      icon={PartyPopper}
      iconColor="emerald"
      darkMode={darkMode}
    >
      {/* Main Message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-3xl p-8 md:p-10 ${
          darkMode ? 'bg-slate-800' : 'bg-white'
        } shadow-2xl border-2 ${
          darkMode ? 'border-emerald-700/50' : 'border-emerald-200'
        } mb-8`}
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 mb-6 shadow-xl"
          >
            <Sparkles className="w-14 h-14 text-white" />
          </motion.div>
          
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-3xl md:text-4xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}
          >
            ¡Felicidades por completar el cuadernillo!
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`text-lg leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            Ahora tienes las herramientas necesarias para usar la tecnología de manera 
            responsable y crear hábitos digitales saludables en tu familia.
          </motion.p>
        </div>
      </motion.div>

      {/* Key Points Grid */}
      <motion.div
        className="grid md:grid-cols-3 gap-5 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.4 }}
      >
        {[
          { icon: Lightbulb, title: 'Conocimiento', color: 'yellow', desc: 'Aprendiste sobre los riesgos y beneficios' },
          { icon: Heart, title: 'Compromiso', color: 'rose', desc: 'Te comprometiste con cambios positivos' },
          { icon: Trophy, title: 'Acción', color: 'amber', desc: 'Ahora es momento de implementar' },
        ].map((item, i) => {
          const Icon = item.icon;
          const colorMap = {
            yellow: 'from-yellow-400 to-orange-400',
            rose: 'from-rose-400 to-pink-400',
            amber: 'from-amber-400 to-orange-400',
          };
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05, y: -8 }}
              className={`p-6 rounded-2xl text-center transition-all ${
                darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:shadow-lg'
              } shadow-lg`}
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.2 }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${colorMap[item.color]} mb-4`}
              >
                <Icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {item.title}
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Final Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className={`p-8 rounded-2xl text-center mb-8 ${
          darkMode 
            ? 'bg-gradient-to-r from-emerald-900/50 to-cyan-900/50 border border-emerald-800' 
            : 'bg-gradient-to-r from-emerald-50 to-cyan-50 border border-emerald-300'
        }`}
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-4"
        >
          <Zap className={`w-8 h-8 mx-auto ${
            darkMode ? 'text-yellow-400' : 'text-yellow-500'
          }`} />
        </motion.div>
        
        <p className={`text-lg font-bold mb-3 ${
          darkMode ? 'text-white' : 'text-slate-800'
        }`}>
          Recuerda
        </p>
        
        <p className={`text-base leading-relaxed ${
          darkMode ? 'text-slate-300' : 'text-slate-700'
        }`}>
          La tecnología es una herramienta poderosa que puede mejorar nuestras vidas cuando 
          la usamos de manera consciente y equilibrada. El cambio comienza con pequeños pasos, 
          así que <strong>¡comienza hoy mismo!</strong>
        </p>
      </motion.div>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className={`p-6 rounded-2xl mb-8 ${
          darkMode 
            ? 'bg-slate-800 border border-slate-700' 
            : 'bg-blue-50 border border-blue-200'
        }`}
      >
        <div className="flex items-start gap-4">
          <Star className={`w-6 h-6 flex-shrink-0 mt-1 ${
            darkMode ? 'text-blue-400' : 'text-blue-600'
          }`} />
          <div>
            <p className={`font-bold text-lg mb-3 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}>
              Próximos pasos recomendados
            </p>
            <ul className={`space-y-2 text-sm ${
              darkMode ? 'text-slate-400' : 'text-slate-700'
            }`}>
              <li>✓ Comparte lo aprendido con tu familia</li>
              <li>✓ Implementa las reglas que creaste</li>
              <li>✓ Busca apoyo en plataformas educativas</li>
              <li>✓ Revisa tu progreso mensualmente</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Author Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center space-y-2"
      >
        <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
          Material educativo creado por
        </p>
        <p className={`text-lg font-bold ${
          darkMode ? 'text-slate-300' : 'text-slate-800'
        }`}>
          José Antonio Rivera Urbina
        </p>
        <p className={`text-sm ${
          darkMode ? 'text-slate-600' : 'text-slate-400'
        }`}>
          UNAD - 2026
        </p>
      </motion.div>

      {/* Celebration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="text-center mt-8"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-5xl"
        >
          🎉 📱 💻 🌐 ✨
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}