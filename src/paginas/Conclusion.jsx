import { motion } from 'framer-motion';
import SectionWrapper from '../componentes/SectionWrapper';

export default function Conclusion({ darkMode }) {
  const items = [
    {
      emoji: '💡',
      title: 'Conocimiento',
      description: 'Dominas los riesgos y beneficios digitales',
      bgColor: '#FEF3C7'
    },
    {
      emoji: '❤️',
      title: 'Compromiso',
      description: 'Sellaste un pacto de honor familiar',
      bgColor: '#FCE7F3'
    },
    {
      emoji: '🏆',
      title: 'Dominio',
      description: 'Estás listo para liderar con el ejemplo',
      bgColor: '#D1FAE5'
    }
  ];

  return (
    <SectionWrapper
      title="Conclusión"
      subtitle="Tu viaje hacia una vida digital saludable"
      darkMode={darkMode}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Main Celebration Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px',
            padding: '24px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>✨</div>

          <h3
            style={{
              fontSize: '18px',
              fontWeight: '700',
              color: '#12163A',
              marginBottom: '8px',
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}
          >
            ¡Misión completada!
          </h3>

          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: '1.55',
              margin: '0'
            }}
          >
            Has recorrido todo el cuadernillo y ahora posees el conocimiento para transformar la tecnología de un obstáculo a un aliado para tu bienestar y el de tu familia.
          </p>
        </motion.div>

        {/* Impact Grid - 3 columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '14px',
                padding: '16px',
                textAlign: 'center',
                transition: 'all 0.15s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#AFA9EC';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
              }}
            >
              <div
                style={{
                  fontSize: '32px',
                  marginBottom: '8px',
                  backgroundColor: item.bgColor,
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '10px',
                  margin: '0 auto 8px'
                }}
              >
                {item.emoji}
              </div>
              <h4
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#12163A',
                  margin: '0 0 4px 0',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                {item.title}
              </h4>
              <p
                style={{
                  fontSize: '12px',
                  color: '#666',
                  lineHeight: '1.55',
                  margin: '0'
                }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Final Reminder Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '14px',
            padding: '16px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}
        >
          <div style={{ fontSize: '24px', flexShrink: 0, marginTop: '2px' }}>⚡</div>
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
              Recuerda siempre
            </h4>
            <p
              style={{
                fontSize: '12px',
                color: '#666',
                lineHeight: '1.55',
                margin: '0'
              }}
            >
              La tecnología es una extensión de nuestras capacidades, no un sustituto de nuestra humanidad. El cambio duradero comienza con pequeñas acciones conscientes. <strong>¡Mantén vuestro compromiso vivo!</strong>
            </p>
          </div>
        </motion.div>

        {/* Footer / Credits */}
        <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(0,0,0,0.06)', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '12px', fontSize: '24px' }}>
            {['🎉', '📱', '💻', '🌐', '✨'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              >
                {e}
              </motion.span>
            ))}
          </div>

          <div style={{ marginTop: '12px' }}>
            <p
              style={{
                fontSize: '10px',
                fontWeight: '600',
                color: '#888',
                textTransform: 'uppercase',
                margin: '0 0 4px 0',
                letterSpacing: '0.5px'
              }}
            >
              Creado con pasión por
            </p>
            <h5
              style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#12163A',
                margin: '0 0 4px 0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
            >
              José Antonio Rivera Urbina
            </h5>
            <p
              style={{
                fontSize: '11px',
                fontWeight: '600',
                color: '#0050d5',
                margin: '0'
              }}
            >
              UNAD - 2026
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}