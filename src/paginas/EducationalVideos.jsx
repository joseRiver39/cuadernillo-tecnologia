import { motion } from 'framer-motion';
import { Play, Video } from 'lucide-react';

const videos = [
  {
    id: 1,
    title: 'Hábitos Digitales Saludables',
    description: 'Aprende a mantener un equilibrio saludable con la tecnología en tu vida diaria.',
    videoId: 'd7_kIP-q0Kc', // Hábitos digitales
    duration: '12:34',
  },
  {
    id: 2,
    title: 'Educación Digital para Familias',
    description: 'Guía para padres sobre cómo enseñar a sus hijos a usar la tecnología de forma responsable.',
    videoId: 'WjTby3t2L1M', // Educación digital
    duration: '8:45',
  },
  {
    id: 3,
    title: 'Tiempo de Pantalla: ¿Cuánto es demasiado?',
    description: 'Entiende los límites recomendados de tiempo frente a pantallas según la edad.',
    videoId: 'B3GKkWL9MfA', // Screen time
    duration: '10:20',
  },
];

export default function EducationalVideos({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
          darkMode ? 'bg-purple-900' : 'bg-purple-100'
        }`}>
          <Video className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
        </div>
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Videos Educativos
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Contenido visual sobre uso responsable de la tecnología
        </p>
      </div>

      <div className="space-y-6">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-2xl overflow-hidden shadow-xl ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
          >
            {/* Video Container */}
            <div className="relative aspect-video bg-slate-900">
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            
            {/* Video Info */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {video.title}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {video.description}
                  </p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                  darkMode ? 'bg-slate-700' : 'bg-slate-100'
                }`}>
                  <Play className="w-4 h-4 text-red-500" />
                  <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {video.duration}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className={`mt-8 p-6 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
      >
        <p className={`text-center ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          💡 <strong>Actividad:</strong> Ve estos videos junto con tu familia y discute lo que aprendieron.
        </p>
      </motion.div>
    </motion.div>
  );
}