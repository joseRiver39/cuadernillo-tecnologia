import { motion } from 'framer-motion';
import { ExternalLink, Play, GraduationCap, Award, BookOpen, MonitorPlay, School, Sparkles } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';

const platforms = [
  {
    id: 1,
    name: 'YouTube',
    description: 'Miles de canales educativos con contenido sobre tecnología, ciencia, matemáticas y más.',
    url: 'https://www.youtube.com',
    icon: Play,
    color: 'red',
    features: ['Tutoriales', 'Cursos', 'Conferencias'],
    rating: '4.8',
  },
  {
    id: 2,
    name: 'Khan Academy',
    description: 'Plataforma gratuita con cursos de matemáticas, ciencias, programación y más.',
    url: 'https://es.khanacademy.org',
    icon: GraduationCap,
    color: 'green',
    features: ['Gratis', 'Sin anuncios', 'Certificados'],
    rating: '4.9',
  },
  {
    id: 3,
    name: 'Coursera',
    description: 'Cursos universitarios online de las mejores universidades del mundo.',
    url: 'https://www.coursera.org',
    icon: Award,
    color: 'blue',
    features: ['Carreras', 'Especializaciones', 'Certificados'],
    rating: '4.7',
  },
  {
    id: 4,
    name: 'Platzi',
    description: 'La plataforma de educación tecnológica en español más grande de Latinoamérica.',
    url: 'https://platzi.com',
    icon: School,
    color: 'orange',
    features: ['Cursos de tecnología', 'Rutas de aprendizaje', 'Comunidad'],
    rating: '4.8',
  },
  {
    id: 5,
    name: 'Google Classroom',
    description: 'Herramienta gratuita para gestionar tareas y comunicación educativa.',
    url: 'https://classroom.google.com',
    icon: MonitorPlay,
    color: 'purple',
    features: ['Tareas', 'Calificaciones', 'Comunicación'],
    rating: '4.6',
  },
  {
    id: 6,
    name: 'Duolingo',
    description: 'Aprende idiomas de forma divertida y gratuita con gamificación.',
    url: 'https://es.duolingo.com',
    icon: BookOpen,
    color: 'emerald',
    features: ['Idiomas', 'Gamificación', 'Diario'],
    rating: '4.7',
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
    <SectionWrapper
      title="Herramientas Educativas"
      subtitle="Plataformas gratuitas para aprender y crecer"
      darkMode={darkMode}
    >
      <motion.div 
        className="grid md:grid-cols-2 gap-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.08, delayChildren: 0.1 }}
      >
        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          const colors = colorClasses[platform.color];
          
          return (
            <motion.a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.04, y: -8 }}
              whileTap={{ scale: 0.98 }}
              className={`block rounded-2xl p-6 shadow-lg transition-all border hover:border-opacity-100 ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 hover:bg-slate-750 hover:shadow-xl' 
                  : 'bg-white border-slate-200 hover:shadow-xl'
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`flex-shrink-0 p-3 rounded-xl ${colors}`}
                >
                  <Icon className="w-7 h-7" />
                </motion.div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {platform.name}
                    </h3>
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${colors}`}
                    >
                      ⭐ {platform.rating}
                    </motion.div>
                  </div>
                  
                  <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {platform.description}
                  </p>
                </div>
              </div>

              {/* Features Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {platform.features.map((feature) => (
                  <motion.span 
                    key={feature}
                    whileHover={{ scale: 1.1 }}
                    className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                      darkMode 
                        ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {feature}
                  </motion.span>
                ))}
              </div>

              {/* CTA Button */}
              <motion.div
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-all ${colors}`}
                whileHover={{ scale: 1.05 }}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visitar plataforma</span>
              </motion.div>
            </motion.a>
          );
        })}
      </motion.div>

      {/* Tip Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className={`mt-8 p-6 md:p-8 rounded-2xl ${
          darkMode 
            ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-800' 
            : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
        }`}
      >
        <div className="flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className={`w-6 h-6 flex-shrink-0 ${
              darkMode ? 'text-yellow-400' : 'text-yellow-500'
            }`} />
          </motion.div>
          <div>
            <p className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Consejo Importante
            </p>
            <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Explora estas plataformas junto con tu familia y descubre nuevas formas de aprender juntos. 
              Pueden establecer metas de aprendizaje compartidas.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}