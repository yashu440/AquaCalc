'use client';

import { useState } from 'react';
import { FlaskConical, Save, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  calculateAlkalinity,
  getAlkalinityQuality,
} from '@/lib/calculations';

export default function AlkalinityPage() {
  const [sampleVolume, setSampleVolume] = useState('');
  const [titrantVolume, setTitrantVolume] = useState('');
  const [titrantNormality, setTitrantNormality] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  function showToast(message: string, type: 'success' | 'error') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleCalculate() {
    const sv = parseFloat(sampleVolume);
    const tv = parseFloat(titrantVolume);
    const tn = parseFloat(titrantNormality);

    if (isNaN(sv) || isNaN(tv) || isNaN(tn) || sv <= 0 || tv < 0 || tn <= 0) {
      showToast('Please enter valid positive numbers for all fields.', 'error');
      return;
    }

    try {
      const alk = calculateAlkalinity(sv, tv, tn);
      setResult(alk);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Calculation error', 'error');
    }
  }

  function handleReset() {
    setSampleVolume('');
    setTitrantVolume('');
    setTitrantNormality('');
    setResult(null);
  }

  async function handleSave() {
    if (result === null) return;
    setSaving(true);
    try {
      const res = await fetch('/api/calculations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'alkalinity',
          inputs: {
            sampleVolume: parseFloat(sampleVolume),
            titrantVolume: parseFloat(titrantVolume),
            titrantNormality: parseFloat(titrantNormality),
          },
          result,
          unit: 'mg/L CaCO₃',
        }),
      });
      if (res.ok) {
        showToast('Calculation saved successfully!', 'success');
      } else {
        showToast('Failed to save. Check Supabase configuration.', 'error');
      }
    } catch {
      showToast('Failed to save. Check your connection.', 'error');
    } finally {
      setSaving(false);
    }
  }

  const quality = result !== null ? getAlkalinityQuality(result) : null;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🧪 Alkalinity Calculator</h1>
        <p>
          Calculate total alkalinity using titration method. Results expressed as
          mg/L CaCO₃ (calcium carbonate equivalent).
        </p>
      </div>

      <div className="calculator-layout">
        {/* Input Form */}
        <div className="card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '24px',
            }}
          >
            <div
              className="stat-icon blue"
              style={{ width: 36, height: 36 }}
            >
              <FlaskConical size={18} />
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Input Parameters</h2>
          </div>

          <div className="calculator-form">
            <div className="form-group">
              <label htmlFor="sample-volume">Sample Volume</label>
              <input
                id="sample-volume"
                type="number"
                placeholder="e.g. 100"
                value={sampleVolume}
                onChange={(e) => setSampleVolume(e.target.value)}
                min="0"
                step="any"
              />
              <span className="input-hint">Volume of water sample in mL</span>
            </div>

            <div className="form-group">
              <label htmlFor="titrant-volume">Titrant Volume</label>
              <input
                id="titrant-volume"
                type="number"
                placeholder="e.g. 5.2"
                value={titrantVolume}
                onChange={(e) => setTitrantVolume(e.target.value)}
                min="0"
                step="any"
              />
              <span className="input-hint">
                Volume of acid (H₂SO₄) used in mL
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="titrant-normality">Titrant Normality</label>
              <input
                id="titrant-normality"
                type="number"
                placeholder="e.g. 0.02"
                value={titrantNormality}
                onChange={(e) => setTitrantNormality(e.target.value)}
                min="0"
                step="any"
              />
              <span className="input-hint">Normality of titrant (N)</span>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button className="btn btn-primary" onClick={handleCalculate}>
                Calculate
              </button>
              <button className="btn btn-secondary" onClick={handleReset}>
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div>
          <div className="result-card">
            <span className="result-label">Alkalinity Result</span>
            {result !== null ? (
              <>
                <div className="result-value">
                  {result.toFixed(2)}
                </div>
                <div className="result-unit">mg/L as CaCO₃</div>

                {quality && (
                  <>
                    <div
                      className="quality-badge"
                      style={{
                        background: `${quality.color}18`,
                        color: quality.color,
                        border: `1px solid ${quality.color}40`,
                      }}
                    >
                      <CheckCircle2 size={14} />
                      {quality.level}
                    </div>
                    <p className="quality-description">
                      {quality.description}
                    </p>
                  </>
                )}

                <button
                  className="btn btn-primary"
                  style={{ marginTop: '24px', width: '100%' }}
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? (
                    <span className="spinner" />
                  ) : (
                    <Save size={16} />
                  )}
                  {saving ? 'Saving...' : 'Save to History'}
                </button>
              </>
            ) : (
              <div className="empty-state" style={{ padding: '40px 16px' }}>
                <div className="empty-icon">
                  <FlaskConical size={28} />
                </div>
                <h3>No Result Yet</h3>
                <p>Enter your parameters and click Calculate</p>
              </div>
            )}
          </div>

          {/* Formula Reference */}
          <div
            className="card"
            style={{ marginTop: '16px', padding: '20px' }}
          >
            <h3
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '12px',
              }}
            >
              Formula Used
            </h3>
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                fontFamily: 'monospace',
                fontSize: '14px',
                color: 'var(--accent-primary)',
                textAlign: 'center',
              }}
            >
              Alkalinity = (V<sub>titrant</sub> × N<sub>titrant</sub> × 50000) / V<sub>sample</sub>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === 'success' ? (
            <CheckCircle2 size={18} color="var(--accent-success)" />
          ) : (
            <AlertCircle size={18} color="var(--accent-danger)" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}
