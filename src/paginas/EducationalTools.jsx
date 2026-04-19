import { motion } from 'framer-motion';
import { ExternalLink, Play, GraduationCap, Award, BookOpen, MonitorPlay, School } from 'lucide-react';

const platforms = [
  {
    id: 1,
    name: 'YouTube',
    description: 'Miles de canales educativos con contenido sobre tecnología, ciencia, matemáticas y más.',
    url: 'https://www.youtube.com',
    icon: Play,
    color: 'red',
    features: ['Tutoriales', 'Cursos', 'Conferencias'],
  },
  {
    id: 2,
    name: 'Khan Academy',
    description: 'Plataforma gratuita con cursos de matemáticas, ciencias, programación y más.',
    url: 'https://es.khanacademy.org',
    icon: GraduationCap,
    color: 'green',
    features: ['Gratis', 'Sin anuncios', 'Certificados'],
  },
  {
    id: 3,
    name: 'Coursera',
    description: 'Cursos universitarios online de las mejores universidades del mundo.',
    url: 'https://www.coursera.org',
    icon: Award,
    color: 'blue',
    features: ['Carreras', 'Especializaciones', 'Certificados'],
  },
  {
    id: 4,
    name: 'Platzi',
    description: 'La plataforma de educación tecnológica en español más grande de Latinoamérica.',
    url: 'https://platzi.com',
    icon: School,
    color: 'orange',
    features: ['Cursos de tecnología', 'Rutas de aprendizaje', 'Comunidad'],
  },
  {
    id: 5,
    name: 'Google Classroom',
    description: 'Herramienta gratuita para gestionar tareas y comunicación educativa.',
    url: 'https://classroom.google.com',
    icon: MonitorPlay,
    color: 'purple',
    features: ['Tareas', 'Calificaciones', 'Comunicación'],
  },
  {
    id: 6,
    name: 'Duolingo',
    description: 'Aprende idiomas de forma divertida y gratuita con gamificación.',
    url: 'https://es.duolingo.com',
    icon: BookOpen,
    color: 'emerald',
    features: ['Idiomas', 'Gamificación', 'Diario'],
  },
];

const colorClasses = {
  red: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
};

export default function EducationalTools({ darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Herramientas Educativas
        </h2>
        <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Plataformas gratuitas para aprender y crecer
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          const colors = colorClasses[platform.color];
          
          return (
            <motion.a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className={`block rounded-2xl p-5 shadow-lg transition-all ${
                darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:shadow-xl'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 p-3 rounded-xl ${colors}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {platform.name}
                    </h3>
                    <ExternalLink className={`w-4 h-4 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
                  </div>
                  <p className={`text-sm mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {platform.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {platform.features.map((feature) => (
                      <span 
                        key={feature} 
                        className={`text-xs px-2 py-1 rounded-full ${
                          darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className={`mt-4 w-full py-2 rounded-lg text-center font-medium transition-colors ${
                colors
              } hover:opacity-80`}>
                Ir a la plataforma →
              </div>
            </motion.a>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className={`mt-8 p-6 rounded-2xl ${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}
      >
        <p className={`text-center text-lg ${darkMode ? 'text-white' : 'text-slate-700'}`}>
          🌟 <strong>Consejo:</strong> Explora estas plataformas junto con tu familia y descubre nuevas formas de aprender juntos.
        </p>
      </motion.div>
    </motion.div>
  );
}