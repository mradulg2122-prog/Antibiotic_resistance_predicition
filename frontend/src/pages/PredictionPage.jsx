import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  User, Activity, Pill, AlertCircle, CheckCircle2,
  ClipboardList, RotateCcw, Send, ChevronDown
} from 'lucide-react'
import { predictResistance } from '../services/api'
import AntibioticCard from '../components/AntibioticCard'
import ResultCharts from '../components/ResultCharts'
import LoadingOverlay from '../components/LoadingOverlay'
import ResistanceBadge from '../components/ResistanceBadge'

/* ── Bacterial strains known to the model ─────────────────────────────── */
const BACTERIAL_STRAINS = [
  'E. coli',
  'Klebsiella pneumoniae',
  'Staphylococcus aureus',
  'Pseudomonas aeruginosa',
  'Enterococcus faecalis',
  'Proteus mirabilis',
  'Acinetobacter baumannii',
  'Streptococcus pneumoniae',
  'Enterobacter cloacae',
  'Salmonella typhi',
]

/* ── Toggle switch component ─────────────────────────────────────────── */
function Toggle({ id, value, onChange, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          id={id}
          role="switch"
          aria-checked={value === 'Yes'}
          className={`toggle-track ${value === 'Yes' ? 'on' : ''}`}
          onClick={() => onChange(value === 'Yes' ? 'No' : 'Yes')}
        >
          <div className="toggle-thumb" />
        </div>
        <span style={{ fontSize: 14, color: value === 'Yes' ? '#0ea5e9' : '#64748b', fontWeight: 600, transition: 'color 0.2s' }}>
          {value}
        </span>
      </div>
    </div>
  )
}

/* ── Form field wrapper ─────────────────────────────────────────────── */
function FormField({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 13, color: '#94a3b8', fontWeight: 500 }}>{label}</label>
      {children}
    </div>
  )
}

/* ── Main Prediction Page ────────────────────────────────────────────── */
export default function PredictionPage() {
  const [form, setForm] = useState({
    age: '',
    gender: 'M',
    Souches: 'E. coli',
    Diabetes: 'No',
    Hypertension: 'No',
    Hospital_before: 'No',
    Infection_Freq: '',
  })
  const [loading, setLoading]   = useState(false)
  const [results, setResults]   = useState(null)
  const [error, setError]       = useState(null)

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }))

  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setResults(null)

    // Basic validation
    if (!form.age || !form.Infection_Freq) {
      toast.error('Please fill in Age and Infection Frequency.')
      return
    }

    setLoading(true)
    try {
      const payload = {
        ...form,
        age:            parseInt(form.age),
        Infection_Freq: parseInt(form.Infection_Freq),
      }
      const { data } = await predictResistance(payload)
      setResults(data)
      toast.success('Prediction completed successfully!')
      // Scroll to results
      setTimeout(() => document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (err) {
      const msg = err.response?.data?.detail || 'Connection error. Ensure the backend is running on port 8000.'
      setError(msg)
      toast.error('Prediction failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setForm({ age: '', gender: 'M', Souches: 'E. coli', Diabetes: 'No', Hypertension: 'No', Hospital_before: 'No', Infection_Freq: '' })
    setResults(null)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main style={{ paddingTop: 64, minHeight: '100vh', background: '#0f172a' }}>
      <AnimatePresence>{loading && <LoadingOverlay />}</AnimatePresence>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        {/* ── Page Header ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 36 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.3)',
            borderRadius: 999, padding: '5px 14px', marginBottom: 14,
          }}>
            <Activity size={14} color="#0ea5e9" />
            <span style={{ fontSize: 13, color: '#0ea5e9', fontWeight: 600 }}>Prediction Dashboard</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900,
            fontFamily: 'Outfit, sans-serif', color: '#f1f5f9', marginBottom: 10,
          }}>
            Antibiotic Resistance <span className="gradient-text">Analysis</span>
          </h1>
          <p style={{ fontSize: 15, color: '#94a3b8', maxWidth: 580, lineHeight: 1.7 }}>
            Enter patient details below. The AI will predict resistance status for all available antibiotics.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'start' }}>

          {/* ════════ FORM ════════ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass gradient-border"
            style={{ borderRadius: 20, padding: 32 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <ClipboardList size={20} color="#0ea5e9" />
              <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>
                Patient Information
              </h2>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Age */}
              <FormField label="Age (years)">
                <input
                  id="input-age"
                  type="number"
                  min={0} max={120}
                  value={form.age}
                  onChange={e => setField('age', e.target.value)}
                  className="form-input"
                  placeholder="e.g. 45"
                />
              </FormField>

              {/* Gender */}
              <FormField label="Gender">
                <div style={{ position: 'relative' }}>
                  <select
                    id="input-gender"
                    value={form.gender}
                    onChange={e => setField('gender', e.target.value)}
                    className="form-input"
                    style={{ appearance: 'none' }}
                  >
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                  </select>
                  <ChevronDown size={16} color="#64748b" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                </div>
              </FormField>

              {/* Bacterial Strain */}
              <FormField label="Bacterial Strain (Souche)">
                <div style={{ position: 'relative' }}>
                  <select
                    id="input-souches"
                    value={form.Souches}
                    onChange={e => setField('Souches', e.target.value)}
                    className="form-input"
                    style={{ appearance: 'none' }}
                  >
                    {BACTERIAL_STRAINS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} color="#64748b" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                </div>
              </FormField>

              {/* Infection Frequency */}
              <FormField label="Infection Frequency (past episodes)">
                <input
                  id="input-infection-freq"
                  type="number"
                  min={0} max={50}
                  value={form.Infection_Freq}
                  onChange={e => setField('Infection_Freq', e.target.value)}
                  className="form-input"
                  placeholder="e.g. 2"
                />
              </FormField>

              {/* Toggles */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, paddingTop: 8 }}>
                <Toggle id="toggle-diabetes"    value={form.Diabetes}       onChange={v => setField('Diabetes', v)}       label="Diabetes" />
                <Toggle id="toggle-hypertension" value={form.Hypertension}   onChange={v => setField('Hypertension', v)}   label="Hypertension" />
                <Toggle id="toggle-hospital"    value={form.Hospital_before} onChange={v => setField('Hospital_before', v)} label="Prev. Hospitalization" />
              </div>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{
                      background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                      borderRadius: 10, padding: '12px 16px',
                      display: 'flex', gap: 10, alignItems: 'flex-start',
                    }}
                  >
                    <AlertCircle size={16} color="#ef4444" style={{ flexShrink: 0, marginTop: 2 }} />
                    <p style={{ fontSize: 13, color: '#fca5a5', lineHeight: 1.6 }}>{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  style={{
                    flex: 1,
                    background: loading ? 'rgba(14,165,233,0.4)' : 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
                    color: '#fff', border: 'none', borderRadius: 12,
                    padding: '13px 20px', fontSize: 15, fontWeight: 700,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  <Send size={16} />
                  Predict Resistance
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleReset}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'rgba(255,255,255,0.05)', color: '#94a3b8',
                    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12,
                    padding: '13px 16px', fontSize: 14, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  <RotateCcw size={15} /> Reset
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* ════════ QUICK GUIDE ════════ */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {/* Guide card */}
            <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginBottom: 16 }}>
                📋 Input Guide
              </h3>
              {[
                { field: 'Age', note: 'Patient age in years (0–120)' },
                { field: 'Gender', note: 'Biological sex at birth' },
                { field: 'Bacterial Strain', note: 'Isolated pathogen from culture' },
                { field: 'Infection Frequency', note: 'Previous infection episodes' },
                { field: 'Comorbidities', note: 'Toggle Diabetes / Hypertension as applicable' },
                { field: 'Hospitalization', note: 'Prior hospital admission (increases resistance risk)' },
              ].map(({ field, note }) => (
                <div key={field} style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'flex-start' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#0ea5e9', flexShrink: 0, marginTop: 6 }} />
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#cbd5e1' }}>{field}: </span>
                    <span style={{ fontSize: 13, color: '#64748b' }}>{note}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginBottom: 16 }}>
                🏷️ Result Legend
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { label: 'Susceptible',  desc: 'Antibiotic is effective — recommended for use' },
                  { label: 'Intermediate', desc: 'Borderline effectiveness — use with caution' },
                  { label: 'Resistant',    desc: 'Antibiotic is ineffective — avoid use' },
                ].map(({ label, desc }) => (
                  <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <ResistanceBadge label={label} size="sm" />
                    <span style={{ fontSize: 13, color: '#64748b', flex: 1 }}>{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)',
              borderRadius: 12, padding: 16,
            }}>
              <p style={{ fontSize: 12, color: '#92400e', lineHeight: 1.7 }}>
                ⚠️ <strong style={{ color: '#fbbf24' }}>Clinical Disclaimer:</strong>{' '}
                <span style={{ color: '#94a3b8' }}>
                  This tool is for academic and decision-support purposes only. 
                  Always confirm with laboratory culture and sensitivity results before prescribing.
                </span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* ════════════ RESULTS SECTION ════════════ */}
        <AnimatePresence>
          {results && (
            <motion.div
              id="results-section"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              style={{ marginTop: 48 }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>
                    Resistance Analysis Results
                  </h2>
                  <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>
                    Predictions for {Object.keys(results.predictions).length} antibiotics
                  </p>
                </div>
                {/* Summary badges */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 10, padding: '8px 16px', textAlign: 'center' }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: '#10b981', fontFamily: 'Outfit, sans-serif' }}>{results.summary.susceptible}</p>
                    <p style={{ fontSize: 11, color: '#94a3b8' }}>Susceptible</p>
                  </div>
                  <div style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 10, padding: '8px 16px', textAlign: 'center' }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: '#f59e0b', fontFamily: 'Outfit, sans-serif' }}>{results.summary.intermediate}</p>
                    <p style={{ fontSize: 11, color: '#94a3b8' }}>Intermediate</p>
                  </div>
                  <div style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '8px 16px', textAlign: 'center' }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: '#ef4444', fontFamily: 'Outfit, sans-serif' }}>{results.summary.resistant}</p>
                    <p style={{ fontSize: 11, color: '#94a3b8' }}>Resistant</p>
                  </div>
                </div>
              </div>

              {/* Antibiotic cards grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginBottom: 36 }}>
                {Object.entries(results.predictions).map(([name, label], i) => (
                  <AntibioticCard key={name} name={name} label={label} index={i} />
                ))}
              </div>

              {/* Charts */}
              <div style={{ marginBottom: 36 }}>
                <ResultCharts predictions={results.predictions} />
              </div>

              {/* Recommended antibiotics */}
              {results.recommended_antibiotics.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    background: 'rgba(16,185,129,0.05)',
                    border: '1px solid rgba(16,185,129,0.25)',
                    borderRadius: 18, padding: 28,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'rgba(16,185,129,0.15)',
                      border: '1px solid rgba(16,185,129,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <CheckCircle2 size={18} color="#10b981" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>
                        Recommended Antibiotics
                      </h3>
                      <p style={{ fontSize: 13, color: '#64748b' }}>Predicted as Susceptible — consider for treatment</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {results.recommended_antibiotics.map(ab => (
                      <motion.div
                        key={ab}
                        whileHover={{ scale: 1.05 }}
                        style={{
                          background: 'rgba(16,185,129,0.12)',
                          border: '1px solid rgba(16,185,129,0.3)',
                          borderRadius: 10, padding: '8px 18px',
                          display: 'flex', alignItems: 'center', gap: 8,
                        }}
                      >
                        <Pill size={14} color="#10b981" />
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#34d399', fontFamily: 'Outfit, sans-serif' }}>{ab}</span>
                      </motion.div>
                    ))}
                  </div>
                  <p style={{ fontSize: 12, color: '#475569', marginTop: 16 }}>
                    ℹ️ Verify with microbiological sensitivity reports. This is an AI-assisted recommendation.
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
