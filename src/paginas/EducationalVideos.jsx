import { motion } from 'framer-motion';
import { Play, Video, Play as PlayIcon } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';

const videos = [
  {
    id: 1,
    title: 'Hábitos Digitales Saludables',
    description: 'Aprende a mantener un equilibrio saludable con la tecnología en tu vida diaria.',
    videoId: 'd7_kIP-q0Kc',
    duration: '12:34',
    thumbnail: 'https://img.youtube.com/vi/d7_kIP-q0Kc/maxresdefault.jpg',
  },
  {
    id: 2,
    title: 'Educación Digital para Familias',
    description: 'Guía para padres sobre cómo enseñar a sus hijos a usar la tecnología de forma responsable.',
    videoId: 'WjTby3t2L1M',
    duration: '8:45',
    thumbnail: 'https://img.youtube.com/vi/WjTby3t2L1M/maxresdefault.jpg',
  },
  {
    id: 3,
    title: 'Tiempo de Pantalla: ¿Cuánto es demasiado?',
    description: 'Entiende los límites recomendados de tiempo frente a pantallas según la edad.',
    videoId: 'B3GKkWL9MfA',
    duration: '10:20',
    thumbnail: 'https://img.youtube.com/vi/B3GKkWL9MfA/maxresdefault.jpg',
  },
];

export default function EducationalVideos({ darkMode }) {
  return (
    <SectionWrapper
      title="Videos Educativos"
      subtitle="Contenido visual sobre uso responsable de la tecnología"
      icon={Video}
      iconColor="purple"
      darkMode={darkMode}
    >
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`rounded-2xl overflow-hidden shadow-lg transition-all ${
              darkMode ? 'bg-slate-800 hover:shadow-xl' : 'bg-white hover:shadow-xl'
            }`}
          >
            {/* Video Container */}
            <div className="relative aspect-video bg-slate-900 overflow-hidden group">
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              {/* Play Button Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="bg-red-500 rounded-full p-4"
                >
                  <PlayIcon className="w-8 h-8 text-white fill-white" />
                </motion.div>
              </motion.div>
            </div>
            
            {/* Video Info */}
            <div className="p-6 md:p-7">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <h3 className={`font-bold text-lg mb-2 leading-tight ${
                    darkMode ? 'text-white' : 'text-slate-800'
                  }`}>
                    {video.title}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {video.description}
                  </p>
                </div>
                
                {/* Duration Badge */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium flex-shrink-0 ${
                    darkMode 
                      ? 'bg-slate-700 text-slate-300' 
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Play className="w-4 h-4 text-red-500" />
                  <span className="text-sm">{video.duration}</span>
                </motion.div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open(`https://www.youtube.com/watch?v=${video.videoId}`, '_blank')}
                className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  darkMode
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                <PlayIcon className="w-4 h-4" />
                Ver video completo
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Activity Suggestion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`mt-8 p-6 md:p-8 rounded-2xl text-center ${
          darkMode 
            ? 'bg-slate-800 border border-slate-700' 
            : 'bg-slate-100 border border-slate-200'
        }`}
      >
        <motion.p
          className={`mb-2 text-2xl`}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💡
        </motion.p>
        <p className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Actividad Recomendada
        </p>
        <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          Ve estos videos junto con tu familia y discute lo que aprendieron. Luego, creen juntos 
          un plan de acción para implementar los hábitos saludables sugeridos.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}