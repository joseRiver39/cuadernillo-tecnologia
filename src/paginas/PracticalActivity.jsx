import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Check, Clipboard, Heart, MessageSquare, Lightbulb } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';
import Button from '../componentes/Button';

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
    <SectionWrapper
      title="Actividad Práctica"
      subtitle="Reflexiona y escribe sobre tu uso de la tecnología"
      icon={Clipboard}
      iconColor="amber"
      darkMode={darkMode}
    >
      <div className="space-y-6">
        {/* Question 1 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl p-6 md:p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg border-l-4 border-blue-500`}
        >
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              whileHover={{ rotate: 10 }}
              className={`p-3 rounded-xl ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}
            >
              <MessageSquare className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </motion.div>
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              ¿Cómo usas la tecnología?
            </h3>
          </div>
          
          <p className={`text-sm mb-4 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Describe cómo utilizas los dispositivos tecnológicos en tu vida diaria.
          </p>
          
          <motion.textarea
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            value={technologyUse}
            onChange={(e) => setTechnologyUse(e.target.value)}
            placeholder="Ej: Uso el teléfono para comunicarme con mis amigos, ver videos educativos y hacer tarea..."
            className={`w-full h-40 p-4 rounded-2xl border-2 resize-none font-medium transition-all focus:scale-105 ${
              darkMode 
                ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
            } focus:outline-none`}
          />
        </motion.div>

        {/* Question 2 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-6 md:p-8 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-lg border-l-4 border-emerald-500`}
        >
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              whileHover={{ rotate: 10 }}
              className={`p-3 rounded-xl ${darkMode ? 'bg-emerald-900' : 'bg-emerald-100'}`}
            >
              <Heart className={`w-5 h-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            </motion.div>
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              3 Reglas para un uso responsable
            </h3>
          </div>
          
          <p className={`text-sm mb-6 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Escribe tres reglas que te ayudarían a usar la tecnología de manera más responsable.
          </p>
          
          <div className="space-y-3">
            {rules.map((rule, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <motion.span
                  whileHover={{ scale: 1.2 }}
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                    darkMode 
                      ? 'bg-gradient-to-br from-emerald-600 to-cyan-600 text-white' 
                      : 'bg-gradient-to-br from-emerald-400 to-cyan-400 text-white'
                  }`}
                >
                  {index + 1}
                </motion.span>
                
                <motion.input
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + index * 0.1 }}
                  type="text"
                  value={rule}
                  onChange={(e) => handleRuleChange(index, e.target.value)}
                  placeholder={`Regla ${index + 1}... Ej: No usar teléfono durante la cena`}
                  className={`flex-1 p-3 rounded-xl border-2 font-medium transition-all focus:scale-105 ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                  } focus:outline-none`}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Save Button and Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <Button
            onClick={handleSave}
            disabled={!canSave}
            variant={canSave ? 'secondary' : 'ghost'}
            size="lg"
            fullWidth={true}
            darkMode={darkMode}
            icon={saved ? Check : Save}
          >
            {saved ? '¡Guardado correctamente!' : 'Guardar respuestas'}
          </Button>

          {saved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`flex items-center gap-2 p-4 rounded-xl ${
                darkMode ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Check className="w-5 h-5" />
              <span className="font-medium">Tus respuestas han sido guardadas correctamente</span>
            </motion.div>
          )}
        </motion.div>

        {/* Tip Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className={`p-6 rounded-2xl ${
            darkMode 
              ? 'bg-slate-800 border-l-4 border-yellow-500' 
              : 'bg-yellow-50 border-l-4 border-yellow-500'
          }`}
        >
          <div className="flex items-start gap-3">
            <Lightbulb className={`w-5 h-5 flex-shrink-0 mt-1 ${
              darkMode ? 'text-yellow-400' : 'text-yellow-600'
            }`} />
            <div>
              <p className={`font-bold mb-1 ${darkMode ? 'text-yellow-400' : 'text-yellow-800'}`}>
                Consejo
              </p>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'}`}>
                Comparte tus respuestas con tu familia. Esto puede ayudarte a comprometerte con tus propias reglas 
                y a crear un ambiente de apoyo mutuo.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}