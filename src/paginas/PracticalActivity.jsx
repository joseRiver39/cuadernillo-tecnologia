import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../componentes/SectionWrapper';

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

  const GRAD = 'linear-gradient(135deg, #0050d5 0%, #8539a3 100%)';

  return (
    <SectionWrapper
      title="Actividad práctica"
      subtitle="Reflexiona y escribe sobre tu uso de la tecnología"
      darkMode={darkMode}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Question 1 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px',
            padding: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '24px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              💬
            </div>
            <h3
              style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#12163A',
                margin: '0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
            >
              ¿Cómo usas la tecnología?
            </h3>
          </div>

          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: '1.55',
              marginBottom: '12px',
              margin: '0 0 12px 0'
            }}
          >
            Describe de manera honesta cómo utilizas los dispositivos tecnológicos en tu vida diaria.
          </p>

          <textarea
            value={technologyUse}
            onChange={(e) => setTechnologyUse(e.target.value)}
            placeholder="Ej: Uso el teléfono para comunicarme con mis amigos, ver videos educativos y hacer tareas escolares..."
            style={{
              width: '100%',
              height: '120px',
              padding: '12px',
              borderRadius: '10px',
              border: '2px solid rgba(0,0,0,0.08)',
              fontSize: '12px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: '#1e293b',
              boxSizing: 'border-box',
              resize: 'none',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#8539a3';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(133, 57, 163, 0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </motion.div>

        {/* Question 2 */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px',
            padding: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '24px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              ❤️
            </div>
            <h3
              style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#12163A',
                margin: '0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
            >
              3 reglas para un uso responsable
            </h3>
          </div>

          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: '1.55',
              marginBottom: '12px',
              margin: '0 0 12px 0'
            }}
          >
            Escribe tres reglas simples y realistas que te ayudarían a mejorar tu equilibrio digital.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {rules.map((rule, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '600',
                    color: '#ffffff',
                    fontSize: '12px',
                    flexShrink: 0,
                    background: GRAD
                  }}
                >
                  {index + 1}
                </div>

                <input
                  type="text"
                  value={rule}
                  onChange={(e) => handleRuleChange(index, e.target.value)}
                  placeholder={`Regla ${index + 1}...`}
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '2px solid rgba(0,0,0,0.08)',
                    fontSize: '12px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    color: '#1e293b',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#10B981';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
                  }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Save Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', paddingTop: '12px' }}>
          <motion.button
            whileHover={canSave ? { scale: 1.02 } : {}}
            whileTap={canSave ? { scale: 0.98 } : {}}
            onClick={handleSave}
            disabled={!canSave}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              fontWeight: '600',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              border: 'none',
              cursor: canSave ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease',
              background: canSave ? GRAD : '#D1D5DB',
              color: '#ffffff',
              opacity: canSave ? 1 : 0.6
            }}
          >
            {saved ? '✓ Cambios guardados' : 'Guardar mis respuestas'}
          </motion.button>

          {saved && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: '600',
                backgroundColor: '#D1FAE5',
                color: '#047857'
              }}
            >
              ✓ Tus cambios están protegidos localmente
            </motion.div>
          )}
        </div>

        {/* Tip Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px',
            padding: '16px',
            marginTop: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <div style={{ fontSize: '24px', flexShrink: 0, marginTop: '2px' }}>💡</div>
            <div>
              <h4
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#12163A',
                  margin: '0 0 4px 0',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                ¿Por qué compartirlo?
              </h4>
              <p
                style={{
                  fontSize: '12px',
                  color: '#666',
                  lineHeight: '1.55',
                  margin: '0'
                }}
              >
                Comparte estas reglas con tu familia. Al hacerlas públicas, te comprometes más con ellas y permites que otros te apoyen en tu camino hacia un equilibrio digital saludable.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}