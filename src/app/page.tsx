'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Droplets,
  FlaskConical,
  Waves,
  History,
  TrendingUp,
  Activity,
  Beaker,
} from 'lucide-react';

interface Stats {
  total: number;
  alkalinity: number;
  salinity: number;
  recent: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    alkalinity: 0,
    salinity: 0,
    recent: 'No calculations yet',
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await fetch('/api/calculations');
      if (!res.ok) return;
      const data = await res.json();
      const calcs = data.calculations || [];
      const alkCount = calcs.filter(
        (c: { type: string }) => c.type === 'alkalinity'
      ).length;
      const salCount = calcs.filter(
        (c: { type: string }) => c.type === 'salinity'
      ).length;
      const lastCalc = calcs[0];
      setStats({
        total: calcs.length,
        alkalinity: alkCount,
        salinity: salCount,
        recent: lastCalc
          ? new Date(lastCalc.created_at).toLocaleDateString()
          : 'No calculations yet',
      });
    } catch {
      // Supabase not configured — no-op
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to AquaCalc AI</h1>
          <p>
            Professional-grade water quality analysis at your fingertips.
            Calculate alkalinity and salinity with scientific precision using
            industry-standard formulas.
          </p>

          <div className="quick-actions">
            <Link href="/alkalinity" className="action-card">
              <div
                className="action-icon"
                style={{
                  background: 'rgba(56, 189, 248, 0.12)',
                  color: '#38bdf8',
                }}
              >
                <FlaskConical size={24} />
              </div>
              <div>
                <h3>Alkalinity Calculator</h3>
                <p>Titration-based CaCO₃ analysis</p>
              </div>
            </Link>

            <Link href="/salinity" className="action-card">
              <div
                className="action-icon"
                style={{
                  background: 'rgba(129, 140, 248, 0.12)',
                  color: '#818cf8',
                }}
              >
                <Waves size={24} />
              </div>
              <div>
                <h3>Salinity Calculator</h3>
                <p>Salt mass/volume analysis</p>
              </div>
            </Link>

            <Link href="/history" className="action-card">
              <div
                className="action-icon"
                style={{
                  background: 'rgba(52, 211, 153, 0.12)',
                  color: '#34d399',
                }}
              >
                <History size={24} />
              </div>
              <div>
                <h3>Calculation History</h3>
                <p>View & export past results</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card animate-fade-in animate-delay-1">
          <div className="stat-icon blue">
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.total}</h3>
            <p>Total Calculations</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in animate-delay-2">
          <div className="stat-icon cyan">
            <Beaker size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.alkalinity}</h3>
            <p>Alkalinity Tests</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in animate-delay-3">
          <div className="stat-icon purple">
            <Droplets size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.salinity}</h3>
            <p>Salinity Tests</p>
          </div>
        </div>

        <div className="stat-card animate-fade-in animate-delay-4">
          <div className="stat-icon green">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <h3 style={{ fontSize: '16px', marginTop: '6px' }}>
              {stats.recent}
            </h3>
            <p>Last Calculation</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="page-header" style={{ marginTop: '8px' }}>
        <h2
          style={{
            fontSize: '20px',
            color: 'var(--text-secondary)',
            fontWeight: 600,
          }}
        >
          Why AquaCalc AI?
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px',
        }}
      >
        {[
          {
            title: 'Scientific Accuracy',
            desc: 'Uses precise mass/volume methods for salinity and titration equations for alkalinity.',
            icon: '🔬',
          },
          {
            title: 'Cloud Persistence',
            desc: 'All calculations saved to Supabase. Access your history from any device, anytime.',
            icon: '☁️',
          },
          {
            title: 'CSV Export',
            desc: 'Download your calculation history as CSV for reporting and analysis.',
            icon: '📊',
          },
          {
            title: 'Quality Indicators',
            desc: 'Instant water quality assessment with color-coded safety ratings.',
            icon: '✅',
          },
        ].map((feature) => (
          <div key={feature.title} className="card-gradient">
            <div style={{ fontSize: '28px', marginBottom: '12px' }}>
              {feature.icon}
            </div>
            <h3
              style={{
                fontSize: '15px',
                fontWeight: 600,
                marginBottom: '6px',
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
              }}
            >
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
