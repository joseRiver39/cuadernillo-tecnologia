import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Check, Clipboard, Heart, MessageSquare } from 'lucide-react';

export default function PracticalActivity({ darkMode }) {
  const [technologyUse, setTechnologyUse] = useState('');
  const [rules, setRules] = useState(['', '', '']);
  const [saved, setSaved] = useState(false);

  // Cargar datos guardados
  useEffect(() => {
    const savedData = localStorage.getItem('practicalActivity');
    if (savedData) {
      const { technologyUse, rules } = JSON.parse(savedData);
      setTechnologyUse(technologyUse || '');
      setRules(rules || ['', '', '']);
    }
  }, []);

  const handleRuleChange = (index, value) => {
    const newRules = [...rules];
    newRules[index] = value;
    setRules(newRules);
  };

  const handleSave = () => {
    const data = { technologyUse, rules };
    localStorage.setItem('practicalActivity', JSON.stringify(data));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const canSave = technologyUse.trim() && rules.every(rule => rule.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-amber-900' : 'bg-amber-100'
        }`}>
          <Clipboard className={`w-8 h-8 ${darkMode ? 'text-amber-400' : 'text-amber-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Actividad Práctica
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Reflexiona y escribe sobre tu uso de la tecnología
        </p>
      </div>

      <div className="space-y-6">
        {/* Question 1: How do you use technology? */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
              <MessageSquare className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </div>
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              ¿Cómo usas la tecnología?
            </h3>
          </div>
          <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Describe cómo utilizas los dispositivos tecnológicos en tu vida diaria.
          </p>
          <textarea
            value={technologyUse}
            onChange={(e) => setTechnologyUse(e.target.value)}
            placeholder="Ej: Uso el teléfono para comunicarme con mis amigos, ver videos educativos y hacer tarea..."
            className={`w-full h-32 p-4 rounded-xl border-2 resize-none ${
              darkMode 
                ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-blue-500' 
                : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500'
            } focus:outline-none transition-colors`}
          />
        </motion.div>

        {/* Question 2: Three rules */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-6 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg ${darkMode ? 'bg-emerald-900' : 'bg-emerald-100'}`}>
              <Heart className={`w-5 h-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            </div>
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              3 Reglas para un uso responsable
            </h3>
          </div>
          <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Escribe tres reglas que te ayudarían a usar la tecnología de manera más responsable.
          </p>
          <div className="space-y-3">
            {rules.map((rule, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-200 text-slate-600'
                }`}>
                  {index + 1}
                </span>
                <input
                  type="text"
                  value={rule}
                  onChange={(e) => handleRuleChange(index, e.target.value)}
                  placeholder={`Regla ${index + 1}...`}
                  className={`flex-1 p-3 rounded-xl border-2 ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-emerald-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-emerald-500'
                  } focus:outline-none transition-colors`}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              canSave
                ? darkMode
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-emerald-500 text-white hover:bg-emerald-600'
                : darkMode
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {saved ? (
              <>
                <Check className="w-5 h-5" />
                ¡Guardado!
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Guardar respuestas
              </>
            )}
          </button>
        </motion.div>

        {saved && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}
          >
            ✓ Tus respuestas han sido guardadas correctamente
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}