import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Check, Users } from 'lucide-react';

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-rose-900' : 'bg-rose-100'
        }`}>
          <Heart className={`w-8 h-8 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Compromiso Familiar
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Unamos esfuerzos como familia
        </p>
      </div>

      {!committed ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-3xl p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl`}
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 mb-4">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Juntos por una tecnología responsable
            </h3>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Ingresa el nombre de tu familia para unirte al compromiso
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="Nombre de tu familia..."
              className={`w-full p-4 rounded-xl border-2 text-center text-lg ${
                darkMode 
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-rose-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-rose-500'
              } focus:outline-none transition-colors`}
            />

            <button
              onClick={handleCommit}
              disabled={!familyName.trim()}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                familyName.trim()
                  ? darkMode
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-90'
                    : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-90'
                  : darkMode
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Heart className="inline-block w-5 h-5 mr-2" />
              Confirmar compromiso
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-3xl p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl text-center`}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 mb-6"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>

          <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            ¡Compromiso Confirmado!
          </h3>

          <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-rose-50'} mb-6`}>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Familia
            </p>
            <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {familyName}
            </p>
          </div>

          <p className={`text-lg ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            💝 <strong>Juntos</strong> nos comprometemos a usar la tecnología de manera responsable, 
            creando hábitos digitales saludables y protegiendo el bienestar de nuestra familia.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}