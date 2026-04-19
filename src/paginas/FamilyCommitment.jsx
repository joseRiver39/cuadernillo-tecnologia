import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import SectionWrapper from '../componentes/SectionWrapper';

export default function FamilyCommitment({ darkMode }) {
  const [tipo, setTipo] = useState('familia');
  const [nombre, setNombre] = useState('');
  const [sellado, setSellado] = useState(false);
  const [generando, setGenerando] = useState(false);
  const certIdRef = useRef(null);
  const [fechaCert, setFechaCert] = useState('');

  // Inicializar ID único al montar
  useEffect(() => {
    if (!certIdRef.current) {
      const year = new Date().getFullYear();
      const random = Math.floor(Math.random() * 900) + 100;
      certIdRef.current = `TG-${year}-${random}`;
    }
    setFechaCert(
      new Date().toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    );
  }, []);

  // Cargar certificado guardado
  useEffect(() => {
    const saved = localStorage.getItem('techguide_certificado');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setNombre(data.nombre || '');
        setTipo(data.tipo || 'familia');
        setSellado(true);
        if (data.id) certIdRef.current = data.id;
        if (data.fecha) setFechaCert(data.fecha);
      } catch (e) {
        console.error('Error cargando certificado:', e);
      }
    }
  }, []);

  // Datos dinámicos según tipo
  const datos = {
    familia: {
      label: '👨‍👩‍👧 Familia',
      inputLabel: 'Nombre de tu familia',
      placeholder: 'Ej: Familia Rivera Urbina',
      helper: 'Escribe el nombre de tu familia para continuar',
      botonTexto: 'Sellar compromiso familiar',
      badgeTexto: '👨‍👩‍👧 Compromiso familiar',
      badgeBg: '#EEEDFE',
      badgeColor: '#534AB7',
      titulo: 'Compromiso familiar digital',
      subtitulo: 'Uso responsable de la tecnología en el hogar',
      cuerpo:
        'Se certifica que esta familia ha completado el programa TechGuide y se compromete a promover el uso consciente, equilibrado y seguro de la tecnología en el hogar.',
      tercer_pilar: { icon: '👨‍👩‍👧', label: 'Unión', desc: 'Tecnología que nos acerca' },
      archivo: `Compromiso-${nombre}.pdf`,
      nombrePrefix: 'Familia ',
      selloTexto: '¡Compromiso Sellado!',
    },
    persona: {
      label: '👤 Persona',
      inputLabel: 'Tu nombre completo',
      placeholder: 'Ej: María González',
      helper: 'Escribe tu nombre para continuar',
      botonTexto: 'Obtener mi certificado',
      badgeTexto: '👤 Compromiso personal',
      badgeBg: '#E1F5EE',
      badgeColor: '#085041',
      titulo: 'Compromiso personal digital',
      subtitulo: 'Uso responsable de la tecnología',
      cuerpo: `Se certifica que esta persona ha completado el programa TechGuide y se compromete a aplicar un uso consciente, equilibrado y seguro de la tecnología en su vida diaria.`,
      tercer_pilar: { icon: '🌱', label: 'Crecimiento', desc: 'Desarrollo digital consciente' },
      archivo: `Certificado-${nombre}.pdf`,
      nombrePrefix: '',
      selloTexto: '¡Certificado Obtenido!',
    },
  };

  const datosActuales = datos[tipo];

  const pilares = [
    { icon: '🧠', label: 'Consciencia', desc: 'Uso reflexivo de dispositivos' },
    { icon: '⚖️', label: 'Equilibrio', desc: 'Tiempo digital balanceado' },
    datosActuales.tercer_pilar,
  ];

  const isFormValid = nombre.trim().length > 0;
  const showPreview = nombre.trim().length > 0 && !sellado;

  // Función auxiliar: convertir hex a RGB
  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16),
      ]
      : [255, 255, 255];
  }

  // Generar PDF mejorado
  const generarPDF = async () => {
    setGenerando(true);
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const W = 297;
      const H = 210;
      const isFam = tipo === 'familia';
      const nombreCompleto = isFam ? `Familia ${nombre}` : nombre;

      // ===== FONDO GRADIENTE =====
      doc.setFillColor(244, 244, 250);
      doc.rect(0, 0, W, H, 'F');

      // ===== CARD PRINCIPAL CON BORDE =====
      const margin = 12;
      const cardW = W - margin * 2;
      const cardH = H - margin * 2;

      // Fondo blanco
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(margin, margin, cardW, cardH, 6, 6, 'F');

      // Borde púrpura 1.5mm
      doc.setDrawColor(127, 119, 221);
      doc.setLineWidth(1.5);
      doc.roundedRect(margin, margin, cardW, cardH, 6, 6, 'S');

      // ===== LÍNEA SUPERIOR DECORATIVA =====
      doc.setFillColor(127, 119, 221);
      doc.rect(margin, margin, cardW, 3, 'F');

      // ===== ESQUINAS DECORATIVAS =====
      const esquinaLen = 25;
      const esquinaWidth = 2;

      // Esquina superior izquierda
      doc.setDrawColor(127, 119, 221);
      doc.setLineWidth(esquinaWidth);
      doc.line(margin + 5, margin + 5, margin + 5 + esquinaLen, margin + 5); // horizontal
      doc.line(margin + 5, margin + 5, margin + 5, margin + 5 + esquinaLen); // vertical

      // Esquina superior derecha
      doc.setDrawColor(83, 74, 183);
      doc.line(W - margin - 5, margin + 5, W - margin - 5 - esquinaLen, margin + 5); // horizontal
      doc.line(W - margin - 5, margin + 5, W - margin - 5, margin + 5 + esquinaLen); // vertical

      // Esquina inferior izquierda
      doc.setDrawColor(127, 119, 221);
      doc.line(margin + 5, H - margin - 5, margin + 5 + esquinaLen, H - margin - 5); // horizontal
      doc.line(margin + 5, H - margin - 5, margin + 5, H - margin - 5 - esquinaLen); // vertical

      // Esquina inferior derecha
      doc.setDrawColor(83, 74, 183);
      doc.line(W - margin - 5, H - margin - 5, W - margin - 5 - esquinaLen, H - margin - 5); // horizontal
      doc.line(W - margin - 5, H - margin - 5, W - margin - 5, H - margin - 5 - esquinaLen); // vertical

      // ===== HEADER CON LOGO =====
      const headerY = margin + 10;

      // Logo TG (cuadrado)
      doc.setFillColor(127, 119, 221);
      doc.roundedRect(W / 2 - 10, headerY, 20, 20, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text('TG', W / 2, headerY + 11.5, { align: 'center' });

      // TechGuide + DIGITAL
      doc.setTextColor(18, 22, 58);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text('TechGuide', W / 2 + 15, headerY + 10);

      doc.setTextColor(170, 170, 170);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      doc.text('DIGITAL', W / 2 + 15, headerY + 15);

      // ===== SEPARADOR =====
      doc.setDrawColor(127, 119, 221);
      doc.setLineWidth(1);
      const separadorY = headerY + 28;
      doc.line(W / 2 - 20, separadorY, W / 2 + 20, separadorY);

      // ===== SUPERLABEL =====
      doc.setTextColor(127, 119, 221);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(
        isFam ? 'CERTIFICADO DE COMPROMISO FAMILIAR' : 'CERTIFICADO PERSONAL',
        W / 2,
        separadorY + 10,
        { align: 'center' }
      );

      // ===== TÍTULO PRINCIPAL =====
      doc.setTextColor(18, 22, 58);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      const titleY = separadorY + 18;
      doc.text(datosActuales.titulo, W / 2, titleY, { align: 'center' });

      // ===== SUBTÍTULO =====
      doc.setTextColor(136, 136, 136);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const subtitleY = titleY + 10;
      doc.text(datosActuales.subtitulo, W / 2, subtitleY, { align: 'center' });

      // ===== BADGE DE TIPO =====
      doc.setFillColor(...hexToRgb(datosActuales.badgeBg));
      const badgeY = subtitleY + 10;
      doc.roundedRect(W / 2 - 26, badgeY - 2.5, 52, 7, 2, 2, 'F');
      doc.setTextColor(...hexToRgb(datosActuales.badgeColor));
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(datosActuales.badgeTexto, W / 2, badgeY + 2, { align: 'center' });

      // ===== NOMBRE (DESTACADO) =====
      doc.setTextColor(127, 119, 221);
      doc.setFontSize(28);
      doc.setFont('times', 'bolditalic');
      const nombreY = badgeY + 16;
      doc.text(nombreCompleto, W / 2, nombreY, { align: 'center' });

      // ===== CUERPO DEL CERTIFICADO =====
      doc.setTextColor(85, 85, 85);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      const cuerpoY = nombreY + 14;
      const maxWidth = W - margin * 4 - 20;
      const splitCuerpo = doc.splitTextToSize(datosActuales.cuerpo, maxWidth);
      doc.text(splitCuerpo, W / 2, cuerpoY, { align: 'center' });

      // ===== PILARES EN COLUMNAS =====
      const pilaresY = cuerpoY + splitCuerpo.length * 4 + 8;
      const pilarWidth = 28;
      const pilar1X = W / 2 - pilarWidth - 8;
      const pilar2X = W / 2;
      const pilar3X = W / 2 + pilarWidth + 8;

      [
        { x: pilar1X, label: 'CONSCIENCIA' },
        { x: pilar2X, label: 'EQUILIBRIO' },
        {
          x: pilar3X,
          label: tipo === 'familia' ? 'UNIÓN' : 'CRECIMIENTO',
        },
      ].forEach((pilar) => {
        // Fondo pilar
        doc.setFillColor(238, 237, 254);
        doc.roundedRect(pilar.x - pilarWidth / 2, pilaresY, pilarWidth, 13, 2, 2, 'F');

        // Borde
        doc.setDrawColor(175, 169, 236);
        doc.setLineWidth(0.7);
        doc.roundedRect(pilar.x - pilarWidth / 2, pilaresY, pilarWidth, 13, 2, 2, 'S');

        // Texto
        doc.setTextColor(127, 119, 221);
        doc.setFontSize(6);
        doc.setFont('helvetica', 'bold');
        doc.text(pilar.label, pilar.x, pilaresY + 8.5, { align: 'center' });
      });

      // ===== SEPARADOR INFERIOR PUNTEADO =====
      doc.setDrawColor(220, 220, 220);
      doc.setLineDash([2, 2]);
      doc.setLineWidth(0.5);
      const separadorBajo = pilaresY + 20;
      doc.line(margin + 8, separadorBajo, W - margin - 8, separadorBajo);
      doc.setLineDash([]);

      // ===== FECHA E ID =====
      doc.setTextColor(170, 170, 170);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text(fechaCert, margin + 15, separadorBajo + 12);
      doc.text(certIdRef.current, margin + 15, separadorBajo + 20);

      // ===== SELLO CIRCULAR (DERECHA) =====
      const selloX = W - margin - 20;
      const selloY = separadorBajo + 16;

      // Fondo círculo
      doc.setFillColor(238, 237, 254);
      doc.circle(selloX, selloY, 12, 'F');

      // Borde círculo
      doc.setDrawColor(175, 169, 236);
      doc.setLineWidth(1.2);
      doc.circle(selloX, selloY, 12, 'S');

      // Emoji en el círculo
      doc.setFontSize(16);
      doc.setFont('helvetica', 'normal');
      doc.text('🏅', selloX, selloY + 5, { align: 'center' });

      // ===== GUARDAR PDF =====
      const archivo =
        tipo === 'familia'
          ? `Compromiso-${nombre}.pdf`
          : `Certificado-${nombre}.pdf`;
      doc.save(archivo);

      // ===== GUARDAR EN LOCALSTORAGE =====
      localStorage.setItem(
        'techguide_certificado',
        JSON.stringify({
          nombre,
          tipo,
          fecha: fechaCert,
          id: certIdRef.current,
        })
      );

      setSellado(true);
    } catch (error) {
      console.error('Error generando PDF:', error);
      alert('Error al generar el certificado. Por favor intenta de nuevo.');
    } finally {
      setGenerando(false);
    }
  };

  const handleCambiarTipo = (nuevoTipo) => {
    setTipo(nuevoTipo);
    setSellado(false);
    setNombre('');
    localStorage.removeItem('techguide_certificado');
  };

  return (
    <SectionWrapper
      title="Compromiso Digital"
      subtitle="Unamos esfuerzos por un futuro digital seguro"
      darkMode={darkMode}
    >
      <div className="max-w-7xl mx-auto px-4 py-12 font-body">
        <AnimatePresence mode="wait">
          {!sellado ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
            >
              {/* ===== FORMULARIO ===== */}
              <div
                className={`${darkMode ? 'bg-slate-800' : 'bg-white'
                  } rounded-3xl shadow-xl p-8 md:p-10 border ${darkMode ? 'border-slate-700' : 'border-gray-100'
                  } sticky top-8`}
              >
                {/* Selector de Tipo */}
                <div className="flex flex-col items-center mb-12">
                  <p
                    className={`text-xs font-black uppercase tracking-wider mb-5 ${darkMode ? 'text-slate-400' : 'text-[#534AB7]'
                      }`}
                  >
                    ¿Quién se compromete?
                  </p>
                  <div className="flex gap-3 bg-gray-50 dark:bg-slate-900 p-1.5 rounded-2xl border dark:border-slate-700">
                    {['familia', 'persona'].map((t) => (
                      <motion.button
                        key={t}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleCambiarTipo(t)}
                        className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${tipo === t
                            ? 'bg-[#7F77DD] text-white shadow-md shadow-[#7F77DD]/30'
                            : `border border-[#AFA9EC] text-[#534AB7] bg-white dark:bg-slate-800 dark:border-slate-600 dark:text-slate-300`
                          }`}
                      >
                        {t === 'familia' ? '👨‍👩‍👧 Familia' : '👤 Persona'}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Input Section */}
                <div className="mb-8">
                  <label
                    className={`block text-xs font-black uppercase tracking-[0.15em] mb-3 ${darkMode ? 'text-slate-500' : 'text-[#7F77DD]'
                      }`}
                  >
                    {datosActuales.inputLabel}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder={datosActuales.placeholder}
                      className={`w-full px-5 py-4 border-2 rounded-xl text-base font-semibold transition-all duration-300 outline-none ${darkMode
                          ? 'bg-slate-900 border-slate-700 text-white focus:border-[#7F77DD] focus:ring-2 focus:ring-[#7F77DD]/20'
                          : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-[#7F77DD] focus:bg-white focus:ring-2 focus:ring-[#7F77DD]/20'
                        }`}
                    />
                    {!nombre.trim() && (
                      <p className="text-[#aaa] text-xs mt-2.5 italic font-medium">
                        * {datosActuales.helper}
                      </p>
                    )}
                  </div>
                </div>

                {/* Botón Principal */}
                <motion.button
                  whileHover={isFormValid ? { scale: 1.02 } : {}}
                  whileTap={isFormValid ? { scale: 0.98 } : {}}
                  onClick={generarPDF}
                  disabled={!isFormValid || generando}
                  className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.25em] text-white transition-all duration-300 shadow-lg ${isFormValid && !generando
                      ? 'bg-[#7F77DD] hover:bg-[#534AB7] shadow-[#7F77DD]/25 cursor-pointer'
                      : 'bg-gray-300 dark:bg-slate-700 opacity-50 cursor-not-allowed'
                    }`}
                >
                  {generando ? (
                    <>
                      <span className="inline-block animate-spin mr-2">⚙️</span>
                      Sellando...
                    </>
                  ) : (
                    datosActuales.botonTexto
                  )}
                </motion.button>

                {/* Pilares */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 pt-10 border-t dark:border-slate-700">
                  {pilares.map((pilar, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-center p-4"
                    >
                      <span className="text-4xl mb-3 block">{pilar.icon}</span>
                      <h4
                        className={`text-xs font-black uppercase tracking-widest mb-2 ${darkMode ? 'text-slate-300' : 'text-[#534AB7]'
                          }`}
                      >
                        {pilar.label}
                      </h4>
                      <p
                        className={`text-xs leading-relaxed ${darkMode ? 'text-slate-500' : 'text-gray-500'
                          }`}
                      >
                        {pilar.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ===== PREVIEW DEL CERTIFICADO ===== */}
              <AnimatePresence>
                {showPreview && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 30, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className={`${darkMode
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-white border-[#7F77DD]'
                      } rounded-2xl border-2 shadow-2xl overflow-hidden`}
                  >
                    {/* Barra superior decorativa */}
                    <div className="h-3 bg-gradient-to-r from-[#7F77DD] via-[#7F77DD] to-[#534AB7]" />

                    <div className="p-10 space-y-7">
                      {/* Badge */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: 'spring', bounce: 0.4 }}
                        className="text-center"
                      >
                        <span
                          className="inline-block px-5 py-2 rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: datosActuales.badgeBg,
                            color: datosActuales.badgeColor,
                          }}
                        >
                          {datosActuales.badgeTexto}
                        </span>
                      </motion.div>

                      {/* Título */}
                      <motion.h3
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className={`text-center text-xl font-black uppercase tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'
                          }`}
                      >
                        {datosActuales.titulo}
                      </motion.h3>

                      {/* Subtítulo */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`text-center text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-gray-500'
                          }`}
                      >
                        {datosActuales.subtitulo}
                      </motion.p>

                      {/* Nombre */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.25 }}
                        className={`text-center py-8 px-5 rounded-lg border-2 border-dashed ${darkMode
                            ? 'border-slate-600 bg-slate-900/50'
                            : 'border-[#7F77DD]/30 bg-[#F0EDFF]/40'
                          }`}
                      >
                        <p
                          className={`text-3xl font-black italic ${darkMode
                              ? 'text-[#AFA9EC]'
                              : 'text-[#7F77DD]'
                            }`}
                        >
                          {datosActuales.nombrePrefix}{nombre}
                        </p>
                      </motion.div>

                      {/* Pilares dinámicos */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-3 gap-3 text-center"
                      >
                        {pilares.map((pilar, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 + i * 0.05 }}
                            className={`p-4 rounded-lg border ${darkMode
                                ? 'bg-slate-700/50 border-slate-600'
                                : 'bg-[#F0EDFF]/50 border-[#7F77DD]/20'
                              }`}
                          >
                            <p className="text-2xl mb-2">{pilar.icon}</p>
                            <p
                              className={`text-[10px] font-black uppercase tracking-wider ${darkMode
                                  ? 'text-slate-300'
                                  : 'text-[#534AB7]'
                                }`}
                            >
                              {pilar.label}
                            </p>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Fecha e ID */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className={`text-center text-xs font-bold pt-6 border-t ${darkMode
                            ? 'text-slate-500 border-slate-700'
                            : 'text-gray-400 border-[#7F77DD]/20'
                          }`}
                      >
                        <p className="font-semibold">{fechaCert}</p>
                        <p className="text-[10px] mt-2 font-mono">
                          {certIdRef.current}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* ===== VISTA DE ÉXITO ===== */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`${darkMode ? 'bg-slate-800' : 'bg-white'
                } rounded-3xl shadow-2xl p-12 md:p-16 text-center overflow-hidden relative border-2 ${darkMode ? 'border-[#7F77DD]/30' : 'border-[#7F77DD]/20'
                }`}
            >
              {/* Fondo Decorativo */}
              <div className="absolute top-0 left-0 w-full h-3 bg-[#7F77DD]" />

              {/* Checkmark animado */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  bounce: 0.6,
                  duration: 0.8,
                  delay: 0.1,
                }}
                className="w-28 h-28 rounded-full bg-[#7F77DD] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-[#7F77DD]/40"
              >
                <svg
                  className="w-16 h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>

              {/* Título */}
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`text-4xl md:text-6xl font-black mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'
                  }`}
              >
                {datosActuales.selloTexto}
              </motion.h3>

              {/* Subtítulo */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className={`text-lg font-semibold mb-8 ${darkMode ? 'text-slate-400' : 'text-gray-500'
                  }`}
              >
                Tu certificado está listo para descargar
              </motion.p>

              {/* Certificado Resumen */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`p-10 rounded-2xl mb-12 border-2 ${darkMode
                    ? 'bg-slate-900/50 border-slate-700'
                    : 'bg-gradient-to-br from-[#F0EDFF] to-white border-[#7F77DD]/30'
                  }`}
              >
                <span
                  className={`text-xs font-black uppercase tracking-[0.3em] block mb-4 ${darkMode ? 'text-slate-500' : 'text-gray-400'
                    }`}
                >
                  Certificado de Honor
                </span>
                <p className="text-5xl font-black text-[#534AB7] tracking-tight mb-4">
                  {nombre}
                </p>
                <div className="space-y-2">
                  <p
                    className={`text-sm font-bold ${darkMode ? 'text-slate-500' : 'text-gray-500'
                      }`}
                  >
                    {fechaCert}
                  </p>
                  <p
                    className={`text-xs font-mono font-bold ${darkMode ? 'text-slate-600' : 'text-gray-400'
                      }`}
                  >
                    ID: {certIdRef.current}
                  </p>
                </div>
              </motion.div>

              {/* Botones de acción */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={generarPDF}
                  className="text-sm font-black uppercase tracking-[0.2em] px-10 py-4 rounded-xl bg-[#7F77DD] text-white hover:bg-[#534AB7] transition-all shadow-lg hover:shadow-xl"
                >
                  📥 Descargar nuevamente
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSellado(false);
                    setNombre('');
                    localStorage.removeItem('techguide_certificado');
                  }}
                  className={`text-sm font-black uppercase tracking-[0.2em] px-10 py-4 rounded-xl transition-all shadow-lg ${darkMode
                      ? 'text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800'
                      : 'text-gray-600 hover:text-[#534AB7] bg-gray-100 hover:bg-gray-200'
                    }`}
                >
                  🔄 Crear otro certificado
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}