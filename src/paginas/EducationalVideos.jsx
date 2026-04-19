import { motion } from 'framer-motion';
import SectionWrapper from '../componentes/SectionWrapper';

const videos = [
  {
    id: 1,
    title: 'Hábitos digitales saludables',
    description: 'Aprende a mantener un equilibrio saludable con la tecnología en tu vida diaria.',
    videoId: 'Yc-1BOcNtc0',
    duration: '05:14',
    thumbnail: 'https://img.youtube.com/vi/Yc-1BOcNtc0/hqdefault.jpg',
  },
  {
    id: 2,
    title: 'Educación digital para familias',
    description: 'Guía para padres sobre cómo enseñar a sus hijos a usar la tecnología de forma responsable.',
    videoId: 'PfND-QvJNuY',
    duration: '03:45',
    thumbnail: 'https://img.youtube.com/vi/PfND-QvJNuY/hqdefault.jpg',
  },
  {
    id: 3,
    title: 'Tiempo de pantalla: ¿Cuánto es demasiado?',
    description: 'Entiende los límites recomendados de tiempo frente a pantallas según la edad.',
    videoId: '1t8c0gT_WUk',
    duration: '04:20',
    thumbnail: 'https://img.youtube.com/vi/1t8c0gT_WUk/hqdefault.jpg',
  },
];

export default function EducationalVideos({ darkMode }) {
  return (
    <SectionWrapper
      title="Videos educativos"
      subtitle="Contenido visual sobre uso responsable"
      darkMode={darkMode}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: '14px',
              overflow: 'hidden',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#AFA9EC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
            }}
          >
            {/* Video Container */}
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', backgroundColor: '#000' }}>
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title={video.title}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none'
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info */}
            <div style={{ padding: '16px' }}>
              <h3
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#12163A',
                  margin: '0 0 8px 0',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                {video.title}
              </h3>
              <p
                style={{
                  fontSize: '12px',
                  color: '#666',
                  lineHeight: '1.55',
                  margin: '0 0 12px 0'
                }}
              >
                {video.description}
              </p>

              {/* Duration and CTA */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: '#FF0000',
                    backgroundColor: '#FFE5E5',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  ▶️ {video.duration}
                </span>
                <motion.a
                  href={`https://www.youtube.com/watch?v=${video.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    background: 'linear-gradient(135deg, #0050d5 0%, #8539a3 100%)',
                    color: '#ffffff',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '10px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Ver video
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity Suggestion */}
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
          marginTop: '20px',
          textAlign: 'center'
        }}
      >
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>💡</div>
        <h4
          style={{
            fontSize: '13px',
            fontWeight: '600',
            color: '#12163A',
            margin: '0 0 8px 0',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          Actividad recomendada
        </h4>
        <p
          style={{
            fontSize: '12px',
            color: '#666',
            lineHeight: '1.55',
            margin: '0'
          }}
        >
          Ve estos videos junto con tu familia y discute lo que aprendieron. Luego, creen juntos un plan de acción para implementar los hábitos saludables sugeridos.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}