import { motion } from 'framer-motion';
import {
  ArrowRight, Sparkles, Target, BookOpen, Users,
  Shield, ShieldCheck, Brain, Clock, Star, Zap, HeartHandshake,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const featureCards = [
  { Icon: Shield,         color: '#3b82f6', bg: '#eff6ff', label: 'Salud Digital',     desc: 'Protege la visión, postura y bienestar emocional en entornos hiperconectados.' },
  { Icon: ShieldCheck,    color: '#a855f7', bg: '#faf5ff', label: 'Seguridad',          desc: 'Configura el entorno digital familiar de forma segura y confiable.' },
  { Icon: Brain,          color: '#06b6d4', bg: '#ecfeff', label: 'Conciencia',         desc: 'Identifica y gestiona el consumo impulsivo de contenido digital.' },
  { Icon: HeartHandshake, color: '#f43f5e', bg: '#fff1f2', label: 'Retos en Familia',  desc: 'Actividades semanales para desconectar y fortalecer los vínculos.' },
  { Icon: Zap,            color: '#f59e0b', bg: '#fffbeb', label: 'Hábitos Digitales', desc: 'Construye rutinas tecnológicas saludables desde hoy mismo.' },
  { Icon: Users,          color: '#10b981', bg: '#ecfdf5', label: 'Uso Familiar',       desc: 'Guías adaptadas para cada integrante de tu familia.' },
];

const GRAD = 'linear-gradient(135deg, #0050d5 0%, #8539a3 100%)';

export default function Cover({ onStart, darkMode: d, setDarkMode }) {
  return (
    <div
      className="w-full min-h-screen overflow-x-hidden"
      style={{
        fontFamily: "'Inter', 'Manrope', sans-serif",
        background: d
          ? 'linear-gradient(160deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)'
          : 'linear-gradient(160deg, #eff6ff 0%, #ffffff 45%, #faf5ff 100%)',
      }}
    >
      {/* Fixed blobs */}
      <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div style={{ background: d ? 'rgba(139,92,246,0.09)' : 'rgba(96,165,250,0.14)', width: 600, height: 600, borderRadius: '50%', position: 'absolute', top: '-15%', right: '-8%', filter: 'blur(80px)' }} />
        <div style={{ background: d ? 'rgba(0,80,213,0.09)' : 'rgba(167,139,250,0.14)', width: 500, height: 500, borderRadius: '50%', position: 'absolute', bottom: '-10%', left: '-8%', filter: 'blur(80px)' }} />
      </div>

      {/* ── NAVBAR ── */}
      <nav
        className="sticky top-0 z-50 w-full"
        style={{
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          background: d ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.80)',
          borderBottom: d ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 1px 12px rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ maxWidth: 1152, margin: '0 auto', padding: '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 900, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>TG</div>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 16, background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>TechGuide</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Dark mode toggle */}
            <motion.button
              onClick={() => setDarkMode && setDarkMode(!d)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={d ? 'Modo claro' : 'Modo oscuro'}
              style={{
                width: 40, height: 40, borderRadius: '50%', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                background: d ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                transition: 'background 0.2s',
              }}
            >{d ? '☀️' : '🌙'}</motion.button>

            {/* Empezar */}
            <motion.button
              onClick={onStart}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              style={{ background: GRAD, color: '#fff', border: 'none', borderRadius: 999, padding: '10px 22px', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans',sans-serif", boxShadow: '0 4px 14px rgba(0,80,213,0.25)' }}
            >Empezar →</motion.button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ width: '100%', padding: '80px 32px 60px' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 48 }}>

          {/* LEFT — Text */}
          <motion.div
            style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 28 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Pills */}
            <motion.div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }} custom={0} variants={fadeUp} initial="hidden" animate="visible">
              {[{ I: Target, l: 'Práctico' }, { I: BookOpen, l: 'Educativo' }, { I: Users, l: 'Familiar' }].map(({ I, l }) => (
                <span key={l} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 999,
                  fontSize: 13, fontWeight: 600, fontFamily: "'Plus Jakarta Sans',sans-serif",
                  background: d ? 'rgba(255,255,255,0.07)' : '#fff',
                  color: d ? '#cbd5e1' : '#475569',
                  border: d ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                  boxShadow: d ? 'none' : '0 1px 4px rgba(0,0,0,0.06)',
                }}>
                  <I size={13} /> {l}
                </span>
              ))}
            </motion.div>

            {/* H1 */}
            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="visible"
              style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 900,
                fontSize: 'clamp(2.4rem, 4vw, 3.75rem)',
                lineHeight: 1.08, letterSpacing: '-0.03em', margin: 0,
                color: d ? '#f1f5f9' : '#0f172a',
              }}
            >
              Uso responsable de la{' '}
              <span style={{ background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                tecnología
              </span>{' '}
              en el hogar
            </motion.h1>

            {/* Subtitle */}
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              style={{ fontSize: 18, lineHeight: 1.7, color: d ? '#94a3b8' : '#64748b', margin: 0, maxWidth: 480 }}>
              Guía educativa interactiva para familias hacia una vida digital saludable y equilibrada.
            </motion.p>

            {/* CTA */}
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
              <motion.button
                onClick={onStart}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '16px 32px', borderRadius: 999,
                  background: GRAD, color: '#fff', border: 'none',
                  fontWeight: 700, fontSize: 16, cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  boxShadow: '0 12px 30px rgba(0,80,213,0.32)',
                }}
              >
                <Sparkles size={18} />
                Comenzar el viaje
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <ArrowRight size={18} />
                </motion.span>
              </motion.button>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 16px', borderRadius: 12, fontSize: 13, fontWeight: 500,
                background: d ? 'rgba(255,255,255,0.07)' : '#fff',
                color: d ? '#94a3b8' : '#64748b',
                border: d ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e2e8f0',
                boxShadow: d ? 'none' : '0 1px 4px rgba(0,0,0,0.05)',
              }}>
                <Star size={14} color="#f59e0b" fill="#f59e0b" />
                Explora temas y aprende en familia
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — Image */}
          <motion.div
            style={{ flex: '1 1 380px', position: 'relative' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Glow */}
            <div style={{ position: 'absolute', top: -40, right: -40, width: 280, height: 280, borderRadius: '50%', background: 'rgba(0,80,213,0.13)', filter: 'blur(60px)', zIndex: -1 }} />
            <div style={{ position: 'absolute', bottom: -40, left: -40, width: 300, height: 300, borderRadius: '50%', background: 'rgba(133,57,163,0.11)', filter: 'blur(60px)', zIndex: -1 }} />

            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.35 }}
              style={{ width: '100%', aspectRatio: '4/3', borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.14)', border: '4px solid #fff' }}>
              <img src="/family_tech_hero.png" alt="Familia usando tecnología responsablemente" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', right: -12, bottom: 32,
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px', borderRadius: 18,
                background: d ? 'rgba(30,41,59,0.92)' : 'rgba(255,255,255,0.96)',
                backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                border: d ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.9)',
                zIndex: 10,
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#ecfeff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Clock size={16} color="#0891b2" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: d ? '#94a3b8' : '#64748b', margin: 0 }}>Tiempo diario</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: d ? '#f1f5f9' : '#0f172a', margin: 0, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Equilibrio Ideal</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section style={{ width: '100%', padding: '48px 32px 64px' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: 48 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 32, color: d ? '#f1f5f9' : '#0f172a', margin: '0 0 10px' }}>¿Qué aprenderás?</h2>
            <p style={{ fontSize: 16, color: d ? '#94a3b8' : '#64748b', margin: 0 }}>Temas clave para construir una vida digital equilibrada en familia</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {featureCards.map(({ Icon, color, bg, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.07 }}
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.10)', transition: { duration: 0.2 } }}
                style={{
                  borderRadius: 20, padding: 28, display: 'flex', flexDirection: 'column', gap: 18, cursor: 'default',
                  background: d ? 'rgba(30,41,59,0.7)' : '#ffffff',
                  border: d ? '1px solid rgba(255,255,255,0.07)' : '1px solid #f1f5f9',
                  boxShadow: d ? 'none' : '0 2px 12px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 14, background: d ? 'rgba(255,255,255,0.08)' : bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 17, color: d ? '#f1f5f9' : '#0f172a', margin: '0 0 6px' }}>{label}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: d ? '#94a3b8' : '#64748b', margin: 0 }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ width: '100%', padding: '16px 32px 64px' }}>
        <motion.div
          style={{ maxWidth: 720, margin: '0 auto', borderRadius: 28, padding: '60px 48px', textAlign: 'center', background: d ? 'rgba(30,27,75,0.8)' : '#ffffff', boxShadow: d ? '0 0 0 1px rgba(139,92,246,0.2)' : '0 4px 40px rgba(0,0,0,0.08)', border: d ? '1px solid rgba(139,92,246,0.15)' : '1px solid #f1f5f9' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.p style={{ fontSize: 48, margin: '0 0 16px' }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>🚀</motion.p>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 30, color: d ? '#f1f5f9' : '#0f172a', margin: '0 0 12px' }}>
            Empieza hoy a mejorar tus hábitos digitales
          </h2>
          <p style={{ fontSize: 15, color: d ? '#94a3b8' : '#64748b', margin: '0 0 32px', maxWidth: 480, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
            10 secciones interactivas · Actividades para toda la familia · Sin registro
          </p>
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 38px', borderRadius: 999, background: GRAD, color: '#fff', border: 'none', fontWeight: 700, fontSize: 17, cursor: 'pointer', fontFamily: "'Plus Jakarta Sans',sans-serif", boxShadow: '0 14px 36px rgba(0,80,213,0.28)' }}
          >
            <Sparkles size={20} /> Comenzar ahora <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ width: '100%', padding: '24px 32px', borderTop: d ? '1px solid rgba(255,255,255,0.07)' : '1px solid #f1f5f9', background: d ? 'rgba(15,23,42,0.5)' : 'rgba(255,255,255,0.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 900, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>TG</div>
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 14, color: d ? '#f1f5f9' : '#0f172a', margin: 0 }}>TechGuide 2026</p>
              <p style={{ fontSize: 12, color: d ? '#64748b' : '#94a3b8', margin: 0 }}>Educar para un futuro equilibrado.</p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600, fontSize: 13, color: d ? '#cbd5e1' : '#334155', margin: '0 0 4px' }}>José Antonio Rivera Urbina | UNAD - 2026</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4, fontSize: 12, color: '#3b82f6' }}>
              <ShieldCheck size={12} /> Proyecto Educativo Certificado
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}