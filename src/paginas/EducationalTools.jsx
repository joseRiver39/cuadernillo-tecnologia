import { motion } from 'framer-motion';
import SectionWrapper from '../componentes/SectionWrapper';

const platforms = [
  {
    id: 1,
    name: 'YouTube',
    description: 'Miles de canales educativos con contenido sobre tecnología, ciencia, matemáticas y más.',
    url: 'https://www.youtube.com',
    emoji: '▶️',
    color: '#FF0000',
    bgColor: '#FFE5E5',
    features: ['Tutoriales', 'Cursos', 'Conferencias'],
    rating: '4.8',
  },
  {
    id: 2,
    name: 'Khan Academy',
    description: 'Plataforma gratuita con cursos de matemáticas, ciencias, programación y más.',
    url: 'https://es.khanacademy.org',
    emoji: '📚',
    color: '#10B981',
    bgColor: '#E1F5EE',
    features: ['Gratis', 'Sin anuncios', 'Certificados'],
    rating: '4.9',
  },
  {
    id: 3,
    name: 'Coursera',
    description: 'Cursos universitarios online de las mejores universidades del mundo.',
    url: 'https://www.coursera.org',
    emoji: '🎓',
    color: '#3B82F6',
    bgColor: '#E6F1FB',
    features: ['Carreras', 'Especializaciones', 'Certificados'],
    rating: '4.7',
  },
  {
    id: 4,
    name: 'Platzi',
    description: 'La plataforma de educación tecnológica en español más grande de Latinoamérica.',
    url: 'https://platzi.com',
    emoji: '🚀',
    color: '#F97316',
    bgColor: '#FED7AA',
    features: ['Cursos de tecnología', 'Rutas de aprendizaje', 'Comunidad'],
    rating: '4.8',
  },
  {
    id: 5,
    name: 'Google Classroom',
    description: 'Herramienta gratuita para gestionar tareas y comunicación educativa.',
    url: 'https://classroom.google.com',
    emoji: '🏫',
    color: '#A855F7',
    bgColor: '#EDE9FE',
    features: ['Tareas', 'Calificaciones', 'Comunicación'],
    rating: '4.6',
  },
  {
    id: 6,
    name: 'Duolingo',
    description: 'Aprende idiomas de forma divertida y gratuita con gamificación.',
    url: 'https://es.duolingo.com',
    emoji: '🦉',
    color: '#059669',
    bgColor: '#E1F5EE',
    features: ['Idiomas', 'Gamificación', 'Diario'],
    rating: '4.7',
  },
];
export default function EducationalTools({ darkMode }) {
  return (
    <SectionWrapper
      title="Herramientas educativas"
      subtitle="Plataformas gratuitas para aprender y crecer"
      darkMode={darkMode}
    >
      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '12px'
        }}
      >
        {platforms.map((platform, index) => (
          <motion.a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.02 }}
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: '14px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#F8F7FF';
              e.currentTarget.style.borderColor = '#AFA9EC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
            }}
          >
            {/* Icon with background */}
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: platform.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: '24px',
                marginBottom: '4px'
              }}
            >
              {platform.emoji}
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#12163A',
                margin: '0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
            >
              {platform.name}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: '12px',
                color: '#666',
                lineHeight: '1.55',
                marginTop: '4px',
                margin: '0'
              }}
            >
              {platform.description}
            </p>

            {/* Features */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {platform.features.map((f) => (
                <span
                  key={f}
                  style={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: platform.color,
                    backgroundColor: platform.bgColor,
                    padding: '4px 8px',
                    borderRadius: '6px',
                    textTransform: 'uppercase'
                  }}
                >
                  {f}
                </span>
              ))}
            </div>

            {/* Rating Badge */}
            <div
              style={{
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(0,0,0,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '600',
                  color: platform.color,
                  backgroundColor: platform.bgColor,
                  padding: '4px 8px',
                  borderRadius: '6px'
                }}
              >
                ⭐ {platform.rating}
              </span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#0050d5'
                }}
              >
                Ir → 
              </span>
            </div>
          </motion.a>
        ))}
      </motion.div>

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
          marginTop: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              fontSize: '24px',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            💡
          </div>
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
              Consejo de TechGuide
            </h4>
            <p
              style={{
                fontSize: '12px',
                color: '#666',
                lineHeight: '1.55',
                margin: '0'
              }}
            >
              Explora estas plataformas junto con tu familia y descubre nuevas formas de aprender juntos. Pueden establecer metas de aprendizaje compartidas para motivarse mutuamente.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}