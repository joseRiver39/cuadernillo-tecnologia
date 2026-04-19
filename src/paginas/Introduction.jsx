import { motion } from 'framer-motion';
import { Lightbulb, Monitor, Wifi, Zap } from 'lucide-react';
import SectionWrapper from '../componentes/SectionWrapper';
import Card from '../componentes/Card';

export default function Introduction({ darkMode }) {
  const features = [
    {
      icon: Monitor,
      title: 'Trabajo y Estudio',
      description: 'Oficina y aulas virtuales para aprender y trabajar desde cualquier lugar',
      color: 'blue',
    },
    {
      icon: Wifi,
      title: 'Comunicación',
      description: 'Conecta con seres queridos sin importar la distancia geográfica',
      color: 'emerald',
    },
    {
      icon: Zap,
      title: 'Innovación',
      description: 'Acceso a nuevas tecnologías que mejoran nuestra productividad',
      color: 'purple',
    },
  ];

  const colorMap = {
    blue: { bg: darkMode ? 'bg-blue-900' : 'bg-blue-100', text: darkMode ? 'text-blue-400' : 'text-blue-600' },
    emerald: { bg: darkMode ? 'bg-emerald-900' : 'bg-emerald-100', text: darkMode ? 'text-emerald-400' : 'text-emerald-600' },
    purple: { bg: darkMode ? 'bg-purple-900' : 'bg-purple-100', text: darkMode ? 'text-purple-400' : 'text-purple-600' },
  };

  return (
    <SectionWrapper
      title="Introducción"
      subtitle="La tecnología en nuestra vida diaria"
      icon={Lightbulb}
      iconColor="blue"
      darkMode={darkMode}
    >
      {/* Main Content Card */}
      <Card 
        darkMode={darkMode}
        className="p-6 md:p-8 mb-8"
        delay={0.1}
      >
        <p className={`text-lg leading-relaxed ${
          darkMode ? 'text-slate-300' : 'text-slate-700'
        }`}>
          La tecnología forma parte integral de nuestra vida cotidiana. Desde los teléfonos móviles 
          que usamos para comunicarnos, hasta las computadoras que nos permiten trabajar y aprender, 
          los dispositivos tecnológicos están presentes en cada aspecto de nuestras vidas. 
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="block mt-4 p-4 rounded-xl"
            style={{
              background: darkMode ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1))' : 'linear-gradient(135deg, rgba(219, 234, 254, 0.5), rgba(209, 250, 229, 0.5))'
            }}
          >
            <strong>¿Sabías que?</strong> El promedio de tiempo frente a pantallas ha aumentado 
            significativamente en los últimos años, lo que hace fundamental aprender a usar 
            la tecnología de manera responsable.
          </motion.span>
        </p>
      </Card>

      {/* Features Grid */}
      <motion.div
        className="grid md:grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const colors = colorMap[feature.color];

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-2xl cursor-pointer transition-all ${
                darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:shadow-xl'
              } shadow-lg`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${colors.bg} mb-4`}>
                <Icon className={`w-7 h-7 ${colors.text}`} />
              </div>
              <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {feature.title}
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}