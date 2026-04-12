'use client';

import { useState } from 'react';
import { Waves, Save, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { calculateSalinity, getSalinityQuality } from '@/lib/calculations';

export default function SalinityPage() {
  const [saltMass, setSaltMass] = useState('');
  const [waterVolume, setWaterVolume] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  function showToast(message: string, type: 'success' | 'error') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleCalculate() {
    const mass = parseFloat(saltMass);
    const vol = parseFloat(waterVolume);

    if (isNaN(mass) || isNaN(vol) || mass < 0 || vol <= 0) {
      showToast('Please enter valid positive values for all fields.', 'error');
      return;
    }

    try {
      const sal = calculateSalinity(mass, vol);
      setResult(sal);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Calculation error', 'error');
    }
  }

  function handleReset() {
    setSaltMass('');
    setWaterVolume('');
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
          type: 'salinity',
          inputs: {
            saltMass: parseFloat(saltMass),
            waterVolume: parseFloat(waterVolume),
          },
          result,
          unit: 'ppt',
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

  const quality = result !== null ? getSalinityQuality(result) : null;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🌊 Salinity Calculator</h1>
        <p>
          Calculate salinity using the salt mass/volume method. Practical for lab prep
          or aquaculture setups.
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
              className="stat-icon purple"
              style={{ width: 36, height: 36 }}
            >
              <Waves size={18} />
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>
              Input Parameters
            </h2>
          </div>

          <div className="calculator-form">
            <div className="form-group">
              <label htmlFor="salt-mass">Salt Mass</label>
              <input
                id="salt-mass"
                type="number"
                placeholder="e.g. 35.0"
                value={saltMass}
                onChange={(e) => setSaltMass(e.target.value)}
                min="0"
                step="any"
              />
              <span className="input-hint">
                Mass of salt in grams (g)
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="water-volume">Water Volume</label>
              <input
                id="water-volume"
                type="number"
                placeholder="e.g. 1.0"
                value={waterVolume}
                onChange={(e) => setWaterVolume(e.target.value)}
                min="0"
                step="any"
              />
              <span className="input-hint">Volume of water in liters (L)</span>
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
            <span className="result-label">Salinity Result</span>
            {result !== null ? (
              <>
                <div className="result-value">{result.toFixed(2)}</div>
                <div className="result-unit">ppt (g/L)</div>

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
                  <Waves size={28} />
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
              Method Used
            </h3>
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '16px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              <strong style={{ color: 'var(--accent-secondary)' }}>
                Salt Mass / Volume Method
              </strong>
              <br />
              Calculates salinity by dividing the mass of salt (grams) by the volume of water (liters). Result is in parts per thousand (ppt) or g/L.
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
