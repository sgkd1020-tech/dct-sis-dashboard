'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamic imports to avoid SSR issues with client-side data computation
const PropertiesTab    = dynamic(() => import('../components/PropertiesTab'),   { ssr: false })
const Top10Tab         = dynamic(() => import('../components/Top10Tab'),         { ssr: false })
const ScenarioBuilder  = dynamic(() => import('../components/ScenarioBuilder'),  { ssr: false })
const MethodologyTab   = dynamic(() => import('../components/MethodologyTab'),   { ssr: false })

const TABS = [
  { id: 'properties', label: '📊  All Properties' },
  { id: 'top10',      label: '🏆  Top Combinations' },
  { id: 'scenario',   label: '🎛️  Scenario Builder' },
  { id: 'methodology',label: '📖  Methodology' },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('properties')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy-deep)' }}>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header style={{
        background: 'rgba(10, 22, 40, 0.95)',
        borderBottom: '1px solid rgba(201, 168, 76, 0.2)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px' }}>
          {/* Logo row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {/* DCT emblem */}
              <div style={{
                width: 40, height: 40, borderRadius: 8,
                background: 'linear-gradient(135deg, #C9A84C 0%, #E8C96E 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 800, color: '#0A1628',
              }}>
                D
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 18,
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #C9A84C 0%, #E8C96E 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1.1,
                }}>
                  DCT Abu Dhabi
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Sponsorship Intelligence System
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Total Portfolio
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold)' }}>
                  AED 1,045,000,000
                </div>
              </div>
              <div style={{
                background: 'var(--gold-muted)',
                border: '1px solid var(--gold-border)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 11, fontWeight: 700, color: 'var(--gold)',
                letterSpacing: '0.04em',
              }}>
                10 PROPERTIES
              </div>
            </div>
          </div>

          {/* Tab navigation */}
          <nav style={{ display: 'flex', gap: 2 }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={activeTab === tab.id ? 'tab-active' : 'tab-inactive'}
                style={{
                  padding: '10px 18px',
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  background: 'transparent',
                  transition: 'all 0.2s',
                  borderRadius: '6px 6px 0 0',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────────────── */}
      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '28px 24px 48px' }}>
        {/* Section heading */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: 26,
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 4,
          }}>
            {TABS.find(t => t.id === activeTab)?.label.replace(/^\S+\s+/, '')}
          </h1>
          <div style={{ height: 2, width: 48, background: 'linear-gradient(90deg, var(--gold) 0%, transparent 100%)', borderRadius: 1 }} />
        </div>

        {activeTab === 'properties'  && <PropertiesTab />}
        {activeTab === 'top10'       && <Top10Tab />}
        {activeTab === 'scenario'    && <ScenarioBuilder />}
        {activeTab === 'methodology' && <MethodologyTab />}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(201, 168, 76, 0.1)',
        padding: '16px 24px',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: 11,
      }}>
        DCT Abu Dhabi — Sponsorship Intelligence System · GWI Q1–Q4 2025 · Proprietary &amp; Confidential
      </footer>
    </div>
  )
}
