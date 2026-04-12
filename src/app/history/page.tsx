'use client';

import { useEffect, useState } from 'react';
import {
  History,
  Download,
  Trash2,
  Filter,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import type { Calculation } from '@/lib/supabase';

export default function HistoryPage() {
  const [calculations, setCalculations] = useState<Calculation[]>([]);
  const [filter, setFilter] = useState<'all' | 'alkalinity' | 'salinity'>('all');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetchHistory();
  }, [filter]);

  function showToast(message: string, type: 'success' | 'error') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function fetchHistory() {
    setLoading(true);
    try {
      const params = filter !== 'all' ? `?type=${filter}` : '';
      const res = await fetch(`/api/calculations${params}`);
      if (res.ok) {
        const data = await res.json();
        setCalculations(data.calculations || []);
      }
    } catch {
      // Supabase not configured
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/calculations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCalculations((prev) => prev.filter((c) => c.id !== id));
        showToast('Calculation deleted.', 'success');
      } else {
        showToast('Failed to delete.', 'error');
      }
    } catch {
      showToast('Failed to delete.', 'error');
    }
  }

  async function handleExport() {
    try {
      const params = filter !== 'all' ? `?type=${filter}` : '';
      const res = await fetch(`/api/export${params}`);
      if (!res.ok) {
        showToast('Export failed.', 'error');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aquacalc-history-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('CSV exported successfully!', 'success');
    } catch {
      showToast('Export failed.', 'error');
    }
  }

  function formatInputs(inputs: Record<string, number>): string {
    return Object.entries(inputs)
      .map(([k, v]) => {
        const label = k.replace(/([A-Z])/g, ' $1').trim();
        return `${label}: ${v}`;
      })
      .join(', ');
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📜 Calculation History</h1>
        <p>
          View, filter, and export all your past water quality calculations.
        </p>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="filter-group">
          <Filter size={16} style={{ color: 'var(--text-muted)', marginRight: '4px', alignSelf: 'center' }} />
          {(['all', 'alkalinity', 'salinity'] as const).map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={fetchHistory}>
            <RefreshCw size={14} />
            Refresh
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleExport}
            disabled={calculations.length === 0}
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="empty-state">
          <div className="spinner" style={{ width: 32, height: 32 }} />
          <h3 style={{ marginTop: '16px' }}>Loading history...</h3>
        </div>
      ) : calculations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <History size={28} />
          </div>
          <h3>No Calculations Found</h3>
          <p>
            {filter !== 'all'
              ? `No ${filter} calculations yet. Try a different filter or create a new calculation.`
              : 'Start by running an alkalinity or salinity calculation. Your results will appear here.'}
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Inputs</th>
                <th>Result</th>
                <th>Unit</th>
                <th>Date</th>
                <th style={{ width: '60px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {calculations.map((calc) => (
                <tr key={calc.id}>
                  <td>
                    <span className={`type-badge ${calc.type}`}>
                      {calc.type.charAt(0).toUpperCase() + calc.type.slice(1)}
                    </span>
                  </td>
                  <td style={{ fontSize: '13px' }}>{formatInputs(calc.inputs)}</td>
                  <td>
                    <strong style={{ color: 'var(--text-primary)' }}>
                      {Number(calc.result).toFixed(2)}
                    </strong>
                  </td>
                  <td>{calc.unit}</td>
                  <td>
                    {new Date(calc.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-icon"
                      onClick={() => handleDelete(calc.id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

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
