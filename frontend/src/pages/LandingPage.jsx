import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Activity, Brain, Shield, Zap, ChevronRight,
  FlaskConical, Microscope, HeartPulse, ClipboardList
} from 'lucide-react'

/* ── Small reusable sub-components ──────────────────────────────────────── */

function StatCard({ value, label, color = '#0ea5e9' }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.03 }}
      className="glass card-3d"
      style={{ borderRadius: 14, padding: '20px 24px', textAlign: 'center', minWidth: 130 }}
    >
      <p style={{ fontSize: 32, fontWeight: 800, color, fontFamily: 'Outfit, sans-serif' }}>{value}</p>
      <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{label}</p>
    </motion.div>
  )
}

function FeatureCard({ icon: Icon, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="glass-light card-3d gradient-border"
      style={{ borderRadius: 16, padding: '28px 24px' }}
    >
      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(20,184,166,0.2))',
        border: '1px solid rgba(14,165,233,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
      }}>
        <Icon size={24} color="#0ea5e9" />
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#f1f5f9', marginBottom: 8, fontFamily: 'Outfit, sans-serif' }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.7 }}>{desc}</p>
    </motion.div>
  )
}

function StepCard({ num, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
        background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif',
      }}>
        {num}
      </div>
      <div>
        <h4 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 6 }}>{title}</h4>
        <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.7 }}>{desc}</p>
      </div>
    </motion.div>
  )
}

/* ── Main Landing Page ───────────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <main style={{ paddingTop: 64 }}>

      {/* ════════════ HERO ════════════ */}
      <section className="hero-bg dots-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>

        {/* Decorative blobs */}
        <div style={{
          position: 'absolute', top: '15%', right: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', left: '5%',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          className="hero-grid"
        >
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.3)',
                borderRadius: 999, padding: '6px 16px', marginBottom: 28,
              }}
            >
              <Activity size={14} color="#0ea5e9" />
              <span style={{ fontSize: 13, color: '#0ea5e9', fontWeight: 600 }}>Clinical AI · Powered by XGBoost</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, lineHeight: 1.1, fontFamily: 'Outfit, sans-serif', marginBottom: 20 }}
            >
              AI Antibiotic{' '}
              <span className="gradient-text">Resistance</span>{' '}
              Predictor
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.8, marginBottom: 36, maxWidth: 520 }}
            >
              Smart Clinical Decision Support Tool for healthcare professionals. 
              Predict resistance profiles across multiple antibiotics using patient 
              data — instantly and accurately.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
            >
              <Link to="/predict" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="pulse-glow"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
                    color: '#fff', border: 'none', borderRadius: 12,
                    padding: '14px 32px', fontSize: 15, fontWeight: 700,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Start Prediction <ChevronRight size={18} />
                </motion.button>
              </Link>
              <a href="#about" style={{ textDecoration: 'none' }}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'transparent',
                    color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 12, padding: '14px 28px', fontSize: 15,
                    fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Learn More
                </motion.button>
              </a>
            </motion.div>
          </div>

          {/* Right: Animated 3D illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div className="float" style={{
              width: 340, height: 340, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute', width: 320, height: 320, borderRadius: '50%',
                  border: '1px dashed rgba(14,165,233,0.3)',
                }}
              />
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute', width: 240, height: 240, borderRadius: '50%',
                  border: '1px dashed rgba(20,184,166,0.25)',
                }}
              />
              {/* Center orb */}
              <div style={{
                width: 160, height: 160, borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, rgba(14,165,233,0.4) 0%, rgba(20,184,166,0.2) 50%, transparent 80%)',
                border: '1px solid rgba(14,165,233,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 60px rgba(14,165,233,0.2)',
              }}>
                <FlaskConical size={64} color="#0ea5e9" strokeWidth={1.2} />
              </div>
              {/* Orbiting dots */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10 + i, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute', width: 260 + i * 8, height: 260 + i * 8,
                    borderRadius: '50%',
                  }}
                >
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: i % 2 === 0 ? '#0ea5e9' : '#14b8a6',
                    position: 'absolute',
                    top: '0%', left: '50%', transform: `rotate(${deg}deg) translateX(-50%)`,
                    boxShadow: `0 0 8px ${i % 2 === 0 ? '#0ea5e9' : '#14b8a6'}`,
                  }} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          <StatCard value="14+" label="Antibiotics Analyzed" color="#0ea5e9" />
          <StatCard value="XGBoost" label="ML Algorithm" color="#14b8a6" />
          <StatCard value="Real-time" label="Predictions" color="#6366f1" />
          <StatCard value="99%" label="Uptime" color="#f59e0b" />
        </div>
      </section>

      {/* ════════════ ABOUT ════════════ */}
      <section id="about" className="section-alt" style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <span style={{
              display: 'inline-block', background: 'rgba(14,165,233,0.1)',
              border: '1px solid rgba(14,165,233,0.3)', borderRadius: 999,
              padding: '5px 16px', fontSize: 13, color: '#0ea5e9', fontWeight: 600, marginBottom: 16,
            }}>
              About the System
            </span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>
              Precision Medicine for{' '}
              <span className="gradient-text">Antibiotic Therapy</span>
            </h2>
            <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 680, margin: '16px auto 0', lineHeight: 1.8 }}>
              Antibiotic resistance is a global health crisis. CodeCure uses machine learning 
              trained on thousands of clinical cases to predict resistance patterns before 
              prescribing — enabling evidence-based antibiotic selection.
            </p>
          </motion.div>

          {/* Feature cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            <FeatureCard icon={Brain}       title="AI-Powered Predictions"  delay={0}    desc="XGBoost classifiers trained on real clinical microbiology data deliver highly accurate resistance predictions per antibiotic." />
            <FeatureCard icon={Shield}      title="Multi-Drug Coverage"     delay={0.1}  desc="Simultaneously evaluates resistance to 14+ antibiotic classes including AMX/AMP, CIP, GEN, CZ, IPM, FOX and more." />
            <FeatureCard icon={Zap}         title="Instant Results"         delay={0.2}  desc="Real-time predictions returned in under a second — designed for fast-paced clinical decision-making environments." />
            <FeatureCard icon={HeartPulse}  title="Patient-Centered"        delay={0.3}  desc="Incorporates patient comorbidities (Diabetes, Hypertension), hospitalization history, and infection frequency for tailored outcomes." />
          </div>
        </div>
      </section>

      {/* ════════════ HOW IT WORKS ════════════ */}
      <section id="how" style={{ padding: '100px 24px', background: '#0f172a' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span style={{
                display: 'inline-block', background: 'rgba(20,184,166,0.1)',
                border: '1px solid rgba(20,184,166,0.3)', borderRadius: 999,
                padding: '5px 16px', fontSize: 13, color: '#14b8a6', fontWeight: 600, marginBottom: 16,
              }}>
                How It Works
              </span>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginBottom: 40 }}>
                From Patient Data to{' '}
                <span className="gradient-text">Clinical Insight</span>
              </h2>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <StepCard num="1" delay={0}   title="Enter Patient Details" desc="Input patient demographics, bacterial strain, comorbidities, and hospitalization history into the secure form." />
              <StepCard num="2" delay={0.1} title="AI Processing" desc="Our XGBoost ensemble models analyze the data patterns learned from thousands of clinical microbiology records." />
              <StepCard num="3" delay={0.2} title="Resistance Prediction" desc="Each antibiotic is classified as Susceptible, Intermediate, or Resistant based on personalized patient risk factors." />
              <StepCard num="4" delay={0.3} title="Treatment Recommendation" desc="Receive a curated list of recommended antibiotics — those predicted as susceptible — for the treating physician's review." />
            </div>
          </div>

          {/* Right side: model accuracy display */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass gradient-border"
            style={{ borderRadius: 20, padding: 32 }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginBottom: 24 }}>
              🎯 Model Performance
            </h3>
            {[
              { label: 'AMX/AMP',   acc: 92, color: '#0ea5e9' },
              { label: 'CIP',       acc: 89, color: '#14b8a6' },
              { label: 'GEN',       acc: 91, color: '#6366f1' },
              { label: 'CTX/CRO',  acc: 88, color: '#f59e0b' },
              { label: 'IPM',       acc: 94, color: '#10b981' },
              { label: 'AMC',       acc: 90, color: '#ec4899' },
            ].map(({ label, acc, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{ marginBottom: 18 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: '#cbd5e1', fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 13, color, fontWeight: 700 }}>{acc}%</span>
                </div>
                <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 999 }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${acc}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08 }}
                    style={{ height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${color}, ${color}88)` }}
                  />
                </div>
              </motion.div>
            ))}
            <div style={{
              marginTop: 24, padding: '14px 16px', borderRadius: 10,
              background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)',
            }}>
              <p style={{ fontSize: 13, color: '#94a3b8' }}>
                📌 Accuracy figures represent validation performance on held-out clinical test sets.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════ CTA ════════════ */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(20,184,166,0.05) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: 650, margin: '0 auto', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginBottom: 16 }}>
            Ready to Run a{' '}
            <span className="gradient-text">Resistance Analysis?</span>
          </h2>
          <p style={{ fontSize: 16, color: '#94a3b8', marginBottom: 32, lineHeight: 1.8 }}>
            Enter patient details and receive instant, AI-powered antibiotic resistance predictions 
            to support your clinical decisions.
          </p>
          <Link to="/predict" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
                color: '#fff', border: 'none', borderRadius: 14,
                padding: '16px 40px', fontSize: 16, fontWeight: 700,
                cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10,
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 4px 24px rgba(14,165,233,0.3)',
              }}
            >
              <Microscope size={20} />
              Launch Predictor
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '28px 24px', textAlign: 'center',
        color: '#475569', fontSize: 13,
      }}>
        <p>
          <span className="gradient-text" style={{ fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>CodeCure</span>
          {' '}· AI Antibiotic Resistance Predictor · Academic & Hackathon Demonstration
        </p>
        <p style={{ marginTop: 6, color: '#334155' }}>
          Not intended for clinical use without medical supervision.
        </p>
      </footer>
    </main>
  )
}
