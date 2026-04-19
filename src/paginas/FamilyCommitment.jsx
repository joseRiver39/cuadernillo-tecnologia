import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';

export default function FamilyCommitment() {
  const [tipo, setTipo] = useState('familia');
  const [nombre, setNombre] = useState('');
  const [sellado, setSellado] = useState(false);
  const certIdRef = useRef('TG-' + new Date().getFullYear() + '-' + (Math.floor(Math.random() * 900) + 100));
  const fechaHoy = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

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
      } catch (e) {
        console.error('Error cargando certificado:', e);
      }
    }
  }, []);

  const pilaresFamilia = [
    { nombre: 'Union', desc: 'Tecnologia que nos acerca' },
    { nombre: 'Consciencia', desc: 'Uso reflexivo de dispositivos' },
    { nombre: 'Equilibrio', desc: 'Tiempo digital balanceado' },
  ];

  const pilaresPersona = [
    { nombre: 'Conciencia', desc: 'Presencia tecnologica plena' },
    { nombre: 'Equilibrio', desc: 'Armonia digital y bienestar' },
    { nombre: 'Crecimiento', desc: 'Evolucion profesional constante' },
  ];

  const pilares = tipo === 'familia' ? pilaresFamilia : pilaresPersona;

  const generarPDF = () => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const W = 297;
    const H = 210;
    const isFam = tipo === 'familia';

    // FONDO Y CARD
    doc.setFillColor(244, 246, 251);
    doc.rect(0, 0, W, H, 'F');
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(12, 12, W - 24, H - 24, 8, 8, 'F');

    // BORDE EXTERIOR
    doc.setDrawColor(127, 119, 221);
    doc.setLineWidth(0.8);
    doc.roundedRect(12, 12, W - 24, H - 24, 8, 8, 'S');

    // FRANJA SUPERIOR
    doc.setDrawColor(127, 119, 221);
    doc.setLineWidth(3);
    doc.line(12, 15, W - 12, 15);

    // ESQUINAS DECORATIVAS
    doc.setLineWidth(1);
    doc.setDrawColor(127, 119, 221);
    doc.line(20, 20, 40, 20);
    doc.line(20, 20, 20, 38);
    doc.setDrawColor(83, 74, 183);
    doc.line(W - 40, 20, W - 20, 20);
    doc.line(W - 20, 20, W - 20, 38);
    doc.line(20, H - 20, 40, H - 20);
    doc.line(20, H - 20, 20, H - 38);
    doc.setDrawColor(127, 119, 221);
    doc.line(W - 40, H - 20, W - 20, H - 20);
    doc.line(W - 20, H - 20, W - 20, H - 38);

    // LOGO TG (cuadrado redondeado + texto)
    doc.setFillColor(127, 119, 221);
    doc.roundedRect(W / 2 - 15, 22, 12, 12, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6);
    doc.setFont('helvetica', 'bold');
    doc.text('TG', W / 2 - 9, 30, { align: 'center' });
    doc.setTextColor(18, 22, 58);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('TechGuide', W / 2 + 1, 28);
    doc.setTextColor(170, 170, 170);
    doc.setFontSize(5);
    doc.setFont('helvetica', 'normal');
    doc.text('DIGITAL', W / 2 + 1, 33);

    // SEPARADOR
    doc.setDrawColor(127, 119, 221);
    doc.setLineWidth(1.2);
    doc.line(W / 2 - 12, 38, W / 2 + 12, 38);

    // SUPERLABEL
    doc.setTextColor(127, 119, 221);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.text(isFam ? 'CERTIFICADO DE COMPROMISO' : 'CERTIFICADO PERSONAL', W / 2, 44, { align: 'center' });

    // TÍTULO
    doc.setTextColor(18, 22, 58);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(isFam ? 'Compromiso familiar digital' : 'Compromiso personal digital', W / 2, 54, {
      align: 'center',
    });

    // SUBTÍTULO
    doc.setTextColor(136, 136, 136);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('USO RESPONSABLE DE LA TECNOLOGIA', W / 2, 60, { align: 'center' });

    // BADGE — solo texto sin emojis
    doc.setFillColor(isFam ? 238 : 225, isFam ? 237 : 245, isFam ? 254 : 238);
    doc.roundedRect(W / 2 - 26, 63, 52, 7, 3, 3, 'F');
    doc.setTextColor(isFam ? 83 : 8, isFam ? 74 : 80, isFam ? 183 : 65);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'bold');
    doc.text(isFam ? 'Compromiso familiar' : 'Compromiso personal', W / 2, 68, { align: 'center' });

    // NOMBRE
    doc.setTextColor(127, 119, 221);
    doc.setFontSize(20);
    doc.setFont('times', 'bolditalic');
    doc.text(nombre, W / 2, 80, { align: 'center' });

    // CUERPO
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    const l1 = isFam
      ? 'Se certifica que esta familia ha completado el programa TechGuide y se compromete'
      : 'Se certifica que esta persona ha completado el programa TechGuide y se compromete';
    const l2 = isFam
      ? 'a promover el uso consciente, equilibrado y seguro de la tecnologia en el hogar.'
      : 'a aplicar un uso consciente, equilibrado y seguro de la tecnologia en su vida diaria.';
    doc.text(l1, W / 2, 89, { align: 'center' });
    doc.text(l2, W / 2, 95, { align: 'center' });

    // PILARES — solo texto, sin emojis ni íconos
    const rowH = 13;
    const startY = 104;
    const colX = W / 2 - 44;

    pilares.forEach((p, i) => {
      const y = startY + i * (rowH + 3);
      // Fondo fila
      doc.setFillColor(248, 247, 255);
      doc.roundedRect(colX, y, 88, rowH, 3, 3, 'F');
      doc.setDrawColor(175, 169, 236);
      doc.setLineWidth(0.2);
      doc.roundedRect(colX, y, 88, rowH, 3, 3, 'S');
      // Nombre del pilar
      doc.setTextColor(18, 22, 58);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text(p.nombre, colX + 8, y + 5.5);
      // Punto separador
      doc.setFillColor(175, 169, 236);
      doc.circle(colX + 38, y + 4, 0.8, 'F');
      // Descripción
      doc.setTextColor(136, 136, 136);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      doc.text(p.desc, colX + 42, y + 5.5);
    });

    // SEPARADOR PIE
    doc.setDrawColor(220, 220, 220);
    doc.setLineDash([1.5, 1.5]);
    doc.setLineWidth(0.3);
    doc.line(28, 153, W - 28, 153);
    doc.setLineDash([]);

    // FECHA E ID
    doc.setTextColor(170, 170, 170);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(fechaHoy, 32, 160);
    doc.text(certIdRef.current, 32, 165);

    // SELLO TG SOBRIO — doble círculo, solo texto
    const sx = W - 44;
    const sy = 159;
    doc.setFillColor(255, 255, 255);
    doc.circle(sx, sy, 11, 'F');
    doc.setDrawColor(197, 194, 238);
    doc.setLineWidth(0.8);
    doc.circle(sx, sy, 11, 'S');
    doc.setDrawColor(197, 194, 238);
    doc.setLineWidth(0.3);
    doc.circle(sx, sy, 9.5, 'S');
    doc.setTextColor(127, 119, 221);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('TG', sx, sy + 1.5, { align: 'center' });
    doc.setTextColor(170, 170, 170);
    doc.setFontSize(4.5);
    doc.setFont('helvetica', 'normal');
    doc.text('digital', sx, sy + 5.5, { align: 'center' });

    // GUARDAR
    const archivo = isFam ? `Compromiso-${nombre}.pdf` : `Certificado-${nombre}.pdf`;
    doc.save(archivo);

    // PERSISTENCIA
    localStorage.setItem(
      'techguide_certificado',
      JSON.stringify({
        nombre,
        tipo,
        fecha: fechaHoy,
        id: certIdRef.current,
      })
    );

    setSellado(true);
  };

  const isFormValid = nombre.trim().length > 0;

  return (
    <div className="w-full" style={{ background: '#F4F6FB', paddingTop: '24px', paddingBottom: '80px' }}>
      <div className="max-w-[760px] mx-auto" style={{ padding: '0 24px' }}>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ textAlign: 'center', marginBottom: '28px' }}
        >
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#12163A', margin: '0 0 6px 0', textAlign: 'center' }}>Compromiso digital</h1>
          <p style={{ fontSize: '14px', color: '#7F77DD', margin: '0 0 6px 0', textAlign: 'center' }}>Unamos esfuerzos por un futuro digital seguro</p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 36 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              width: '36px',
              height: '3px',
              background: '#7F77DD',
              borderRadius: '2px',
              display: 'block',
              margin: '0 auto 0 auto',
            }}
          />
        </motion.div>

        {/* CONTENIDO PRINCIPAL */}
        <AnimatePresence mode="wait">
          {!sellado ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* GRID 2 COLUMNAS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* COLUMNA IZQUIERDA — FORMULARIO */}
                <div style={{ background: 'white', borderRadius: '14px', border: '1px solid rgba(0,0,0,0.08)', padding: '20px' }}>
                  {/* Toggle tipo */}
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '11px', fontWeight: 700, color: '#7F77DD', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', margin: '0 0 8px 0' }}>
                      ¿Quién se compromete?
                    </p>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                      {['familia', 'persona'].map((t) => (
                        <motion.button
                          key={t}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            setTipo(t);
                            setSellado(false);
                            setNombre('');
                          }}
                          style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: 600,
                            border: tipo === t ? 'none' : '1.5px solid #AFA9EC',
                            background: tipo === t ? '#7F77DD' : 'transparent',
                            color: tipo === t ? 'white' : '#534AB7',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                          }}
                        >
                          {t === 'familia' ? '👨‍👩‍👧 Familia' : '👤 Persona'}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Input */}
                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ fontSize: '11px', fontWeight: 600, color: '#555', display: 'block', marginBottom: '4px' }}>
                      Tu nombre completo
                    </label>
                    <input
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder={tipo === 'familia' ? 'Ej: Familia Rivera Urbina' : 'Ej: María González'}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        border: '2px solid rgba(0,0,0,0.1)',
                        fontSize: '13px',
                        outline: 'none',
                        transition: 'border 0.3s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => (e.target.style.borderColor = '#7F77DD')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(0,0,0,0.1)')}
                    />
                  </div>

                  {/* Botón */}
                  <motion.button
                    whileHover={isFormValid ? { scale: 1.02 } : {}}
                    whileTap={isFormValid ? { scale: 0.97 } : {}}
                    onClick={generarPDF}
                    disabled={!isFormValid}
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      transition: 'all 0.3s',
                      marginBottom: '20px',
                      background: isFormValid ? '#7F77DD' : '#ccc',
                      color: 'white',
                      border: 'none',
                      cursor: isFormValid ? 'pointer' : 'not-allowed',
                      opacity: isFormValid ? 1 : 0.45
                    }}
                  >
                    {tipo === 'familia' ? 'Sellar compromiso familiar' : 'Obtener mi certificado'}
                  </motion.button>

                  {/* Pilares */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '16px' }}>
                    {pilares.map((pilar, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '10px',
                          background: '#F8F7FF',
                          borderRadius: '9px',
                          border: '1px solid rgba(127,119,221,0.12)',
                          padding: '8px 14px'
                        }}
                      >
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#12163A', minWidth: '90px' }}>{pilar.nombre}</span>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#AFA9EC', flexShrink: 0 }} />
                        <span style={{ fontSize: '10px', color: '#888' }}>{pilar.desc}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* COLUMNA DERECHA — PREVIEW */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    position: 'relative',
                    background: 'white',
                    borderRadius: '14px',
                    border: '2px solid #7F77DD',
                    overflow: 'hidden'
                  }}
                >
                  {/* Franja superior */}
                  <div style={{ height: '3px', background: 'linear-gradient(to right, #7F77DD, #534AB7)' }} />

                  {/* Esquinas decorativas */}
                  <div style={{ position: 'absolute', top: '8px', left: '8px', width: '40px', height: '40px', borderTop: '2px solid #7F77DD', borderLeft: '2px solid #7F77DD', borderRadius: '6px 0 0 0' }} />
                  <div style={{ position: 'absolute', top: '8px', right: '8px', width: '40px', height: '40px', borderTop: '2px solid #534AB7', borderRight: '2px solid #534AB7', borderRadius: '0 6px 0 0' }} />
                  <div style={{ position: 'absolute', bottom: '8px', left: '8px', width: '40px', height: '40px', borderBottom: '2px solid #534AB7', borderLeft: '2px solid #534AB7', borderRadius: '0 0 0 6px' }} />
                  <div style={{ position: 'absolute', bottom: '8px', right: '8px', width: '40px', height: '40px', borderBottom: '2px solid #7F77DD', borderRight: '2px solid #7F77DD', borderRadius: '0 0 6px 0' }} />

                  {/* Contenido */}
                  <div style={{ padding: '18px', position: 'relative', zIndex: 10 }}>
                    {/* Logo */}
                    <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                      <div style={{ width: '26px', height: '26px', background: '#7F77DD', borderRadius: '4px', color: 'white', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 4px auto' }}>
                        TG
                      </div>
                      <p style={{ fontSize: '12px', fontWeight: 700, color: '#12163A', margin: 0 }}>TechGuide</p>
                      <p style={{ fontSize: '8px', color: '#aaa', margin: 0 }}>DIGITAL</p>
                    </div>

                    {/* Separador */}
                    <div style={{ width: '36px', height: '2px', background: '#7F77DD', margin: '10px auto 10px auto' }} />

                    {/* Superlabel */}
                    <p style={{ fontSize: '8px', fontWeight: 700, color: '#7F77DD', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '8px', margin: '0 0 8px 0' }}>
                      {tipo === 'familia' ? 'CERTIFICADO DE COMPROMISO' : 'CERTIFICADO PERSONAL'}
                    </p>

                    {/* Título */}
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#12163A', textAlign: 'center', marginBottom: '4px', margin: '0 0 4px 0' }}>
                      {tipo === 'familia' ? 'Compromiso familiar digital' : 'Compromiso personal digital'}
                    </h3>

                    {/* Subtítulo */}
                    <p style={{ fontSize: '9px', color: '#aaa', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px', margin: '0 0 10px 0' }}>
                      Uso responsable de la tecnología
                    </p>

                    {/* Badge */}
                    <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '4px 14px',
                          borderRadius: '10px',
                          fontSize: '9px',
                          fontWeight: 700,
                          background: tipo === 'familia' ? '#EEEDFE' : '#E1F5EE',
                          color: tipo === 'familia' ? '#534AB7' : '#085041'
                        }}
                      >
                        {tipo === 'familia' ? 'Compromiso familiar' : 'Compromiso personal'}
                      </span>
                    </div>

                    {/* Nombre */}
                    <p style={{ fontSize: '20px', fontWeight: 700, fontStyle: 'italic', color: '#7F77DD', textAlign: 'center', marginBottom: '12px', margin: '0 0 12px 0' }}>
                      {nombre || 'Tu nombre aquí'}
                    </p>

                    {/* Pilares compactos */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px' }}>
                      {pilares.map((pilar, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            gap: '8px',
                            background: '#F8F7FF',
                            borderRadius: '6px',
                            padding: '4px 8px',
                            fontSize: '10px'
                          }}
                        >
                          <span style={{ fontWeight: 700, color: '#7F77DD', minWidth: '70px' }}>{pilar.nombre}</span>
                          <span style={{ width: '2px', height: '2px', borderRadius: '50%', background: '#AFA9EC', flexShrink: 0 }} />
                          <span style={{ color: '#888', fontSize: '9px' }}>{pilar.desc}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pie */}
                    <div style={{ borderTop: '1px dashed #ddd', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <p style={{ fontSize: '9px', color: '#bbb', margin: 0 }}>{fechaHoy}</p>
                        <p style={{ fontSize: '9px', color: '#ccc', margin: 0, fontFamily: 'monospace' }}>{certIdRef.current}</p>
                      </div>

                      {/* Sello TG */}
                      <div style={{ position: 'relative', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ position: 'absolute', inset: 0, border: '1.5px solid #C5C2EE', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', inset: '6px', border: '0.8px solid #C5C2EE', borderRadius: '50%' }} />
                        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
                          <p style={{ fontSize: '11px', fontWeight: 700, color: '#7F77DD', margin: 0 }}>TG</p>
                          <p style={{ fontSize: '6px', color: '#aaa', margin: 0, letterSpacing: '0.08em' }}>digital</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            /* ESTADO DE ÉXITO */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                maxWidth: '480px',
                margin: '0 auto',
                background: 'white',
                borderRadius: '14px',
                border: '2px solid #3B6D11',
                padding: '32px',
                textAlign: 'center'
              }}
            >
              {/* Checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.6, duration: 0.8 }}
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: '#3B6D11',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto'
                }}
              >
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>

              {/* Título */}
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#12163A', marginBottom: '4px', margin: '0 0 4px 0' }}>Certificado descargado</h3>

              {/* Info */}
              <p style={{ fontSize: '14px', color: '#7F77DD', fontStyle: 'italic', marginBottom: '4px', margin: '0 0 4px 0' }}>{nombre}</p>
              <p style={{ fontSize: '11px', color: '#aaa', marginBottom: '4px', margin: '0 0 4px 0' }}>{fechaHoy}</p>
              <p style={{ fontSize: '11px', color: '#aaa', fontFamily: 'monospace', margin: 0 }}>{certIdRef.current}</p>

              {/* Botones */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generarPDF}
                  style={{
                    border: '1px solid #7F77DD',
                    background: 'transparent',
                    color: '#7F77DD',
                    padding: '8px 20px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => (e.target.style.background = '#F0EDFF')}
                  onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                >
                  Descargar nuevamente
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSellado(false);
                    setNombre('');
                    localStorage.removeItem('techguide_certificado');
                  }}
                  style={{
                    background: 'transparent',
                    color: '#aaa',
                    padding: '8px 20px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#555')}
                  onMouseLeave={(e) => (e.target.style.color = '#aaa')}
                >
                  Crear otro certificado
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          background: 'white',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          padding: '12px 24px',
          zIndex: 50
        }}
      >
        <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button style={{ border: '1px solid rgba(0,0,0,0.15)', background: 'transparent', padding: '8px 18px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, color: '#12163A', cursor: 'pointer', transition: 'all 0.3s' }} onMouseEnter={(e) => (e.target.style.background = '#f5f5f5')} onMouseLeave={(e) => (e.target.style.background = 'transparent')}>
            Anterior
          </button>

          <div style={{ display: 'flex', gap: '6px' }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <div
                key={i}
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: i === 6 ? '#7F77DD' : '#ddd',
                  transition: 'all 0.3s'
                }}
              />
            ))}
          </div>

          <button style={{ background: '#7F77DD', color: 'white', padding: '8px 20px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s', border: 'none' }} onMouseEnter={(e) => (e.target.style.background = '#534AB7')} onMouseLeave={(e) => (e.target.style.background = '#7F77DD')}>
            Siguiente
          </button>
        </div>
      </motion.div>
    </div>
  );
}
