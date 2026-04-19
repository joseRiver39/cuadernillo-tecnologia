import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Check, Users, Sparkles, ArrowRight } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';
import Button from '../componentes/Button';

export default function FamilyCommitment({ darkMode }) {
  const [familyName, setFamilyName] = useState('');
  const [committed, setCommitted] = useState(false);

  const handleCommit = () => {
    if (familyName.trim()) {
      localStorage.setItem('familyCommitment', JSON.stringify({ name: familyName, date: new Date().toISOString() }));
      setCommitted(true);
    }
  };

  return (
    <SectionWrapper
      title="Compromiso Familiar"
      subtitle="Unamos esfuerzos como familia"
      icon={Heart}
      iconColor="rose"
      darkMode={darkMode}
    >
      {!committed ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-3xl p-8 md:p-10 ${
            darkMode ? 'bg-slate-800' : 'bg-white'
          } shadow-2xl border-2 ${
            darkMode ? 'border-slate-700' : 'border-slate-200'
          }`}
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 mb-6 shadow-xl"
            >
              <Users className="w-12 h-12 text-white" />
            </motion.div>
            
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`text-2xl md:text-3xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}
            >
              Juntos por una tecnología responsable
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-base md:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
            >
              Ingresa el nombre de tu familia para unirte al compromiso de un uso responsable de la tecnología
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div>
              <label className={`block text-sm font-bold mb-3 ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Nombre de tu familia
              </label>
              <motion.input
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Ej: Familia González, Los Martínez, Familia Díaz..."
                className={`w-full p-4 rounded-2xl border-2 text-center text-lg font-semibold transition-all focus:scale-105 ${
                  darkMode 
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20' 
                    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                } focus:outline-none`}
              />
            </div>

            <Button
              onClick={handleCommit}
              disabled={!familyName.trim()}
              variant="secondary"
              size="lg"
              fullWidth={true}
              darkMode={darkMode}
              icon={Heart}
            >
              Confirmar compromiso familiar
            </Button>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 grid md:grid-cols-3 gap-4"
          >
            {[
              { icon: '📱', text: 'Uso consciente' },
              { icon: '⏰', text: 'Límites claros' },
              { icon: '👥', text: 'Comunicación abierta' },
            ].map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl text-center ${
                  darkMode ? 'bg-slate-700' : 'bg-slate-100'
                }`}
              >
                <p className="text-3xl mb-2">{item.icon}</p>
                <p className={`font-medium ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>{item.text}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-3xl p-8 md:p-10 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl text-center border-2 border-rose-500`}
        >
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 25 }}
            className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 mb-8 shadow-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, delay: 0.4, repeat: Infinity }}
            >
              <Check className="w-14 h-14 text-white" />
            </motion.div>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-3xl md:text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}
          >
            ¡Compromiso Confirmado!
          </motion.h3>

          {/* Family Name Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`p-6 rounded-2xl mb-8 ${
              darkMode 
                ? 'bg-slate-700 border border-slate-600' 
                : 'bg-rose-50 border border-rose-200'
            }`}
          >
            <p className={`text-sm font-bold mb-2 ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Familia
            </p>
            <motion.p
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`text-3xl font-bold ${
                darkMode ? 'text-rose-400' : 'text-rose-600'
              }`}
            >
              {familyName}
            </motion.p>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`p-6 rounded-2xl mb-8 ${
              darkMode 
                ? 'bg-gradient-to-r from-rose-900/30 to-pink-900/30 border border-rose-800' 
                : 'bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200'
            }`}
          >
            <p className={`text-lg leading-relaxed ${
              darkMode ? 'text-rose-300' : 'text-rose-700'
            }`}>
              <Sparkles className="inline-block w-5 h-5 mr-2" />
              <strong>Juntos</strong> nos comprometemos a usar la tecnología de manera responsable, 
              creando hábitos digitales saludables y protegiendo el bienestar de nuestra familia.
            </p>
          </motion.div>

          {/* Action Items */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, staggerChildren: 0.1 }}
            className="space-y-3"
          >
            <p className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Próximos pasos:
            </p>
            {[
              'Discutan juntos las recomendaciones aprendidas',
              'Establezcan horarios y límites claros',
              'Creen zonas libres de tecnología en casa',
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  darkMode ? 'bg-slate-700' : 'bg-slate-100'
                }`}
              >
                <ArrowRight className={`w-5 h-5 flex-shrink-0 ${
                  darkMode ? 'text-rose-400' : 'text-rose-600'
                }`} />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                  {step}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </SectionWrapper>
  );
}