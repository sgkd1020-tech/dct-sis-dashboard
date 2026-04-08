'use client'
import { useState, useMemo } from 'react'
import { computePIS, fmtAED, fmtNum } from '../lib/scoring'
import { PROPERTIES, INVESTMENT, BROADCAST, GWI_TAM, SIS, RIS, AQI, SYNERGIES, PRESET_SCENARIOS, GLOBAL_INTERNET } from '../lib/data'

const COMP_CONFIG = [
  { key: 'reach',     label: 'Audience Reach',     max: 25, color: 'var(--navy-light)' },
  { key: 'broadcast', label: 'Broadcast Power',    max: 20, color: 'var(--gold)' },
  { key: 'aqi',       label: 'Audience Quality',   max: 15, color: '#E8C96E' },
  { key: 'calendar',  label: 'Calendar Coverage',  max: 15, color: '#9B59B6' },
  { key: 'geo',       label: 'Geographic Diversity',max:10, color: '#70AD47' },
  { key: 'synergy',   label: 'Synergy Bonuses',    max: 10, color: '#FF6B35' },
  { key: 'diversity', label: 'Sport Diversity',    max:  5, color: '#2E8B57' },
]

function ScoreRing({ value, max = 100, size = 96, strokeWidth = 8, color }) {
  const r   = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const pct  = Math.min(value / max, 1)
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - pct)}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)' }}
      />
    </svg>
  )
}

export default function ScenarioBuilder() {
  const [selected, setSelected] = useState(new Set([0,1,2,3,4,5,6,7,8,9]))
  const [preset, setPreset]     = useState('Full Portfolio')

  const toggleProp = (i) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      setPreset('')
      return next
    })
  }

  const applyPreset = (name) => {
    setPreset(name)
    setSelected(new Set(PRESET_SCENARIOS[name]))
  }

  const result = useMemo(() => computePIS([...selected]), [selected])

  // What each unselected property would add
  const gains = useMemo(() => {
    return [...Array(10).keys()]
      .filter(i => !selected.has(i))
      .map(i => {
        const trial = computePIS([...selected, i])
        return { idx: i, gain: Math.round((trial.total - result.total) * 10) / 10 }
      })
      .sort((a, b) => b.gain - a.gain)
  }, [selected, result])

  return (
    <div className="fade-up">
      {/* Preset scenarios */}
      <div className="mb-6">
        <div style={{ color: 'var(--text-secondary)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
          Preset Scenarios
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.keys(PRESET_SCENARIOS).map(name => (
            <button
              key={name}
              onClick={() => applyPreset(name)}
              style={{
                padding: '5px 14px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 500,
                border: '1px solid',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: preset === name ? 'var(--gold-muted)' : 'transparent',
                borderColor: preset === name ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
                color: preset === name ? 'var(--gold)' : 'var(--text-secondary)',
              }}
            >
              {name}
            </button>
          ))}
          <button
            onClick={() => { setSelected(new Set()); setPreset('') }}
            style={{ padding: '5px 14px', borderRadius: 20, fontSize: 12, border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', background: 'transparent', color: 'var(--text-secondary)' }}
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LEFT: Property selection */}
        <div className="xl:col-span-1">
          <div style={{ color: 'var(--text-secondary)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            Select Properties ({selected.size} / 10)
          </div>
          <div className="flex flex-col gap-2">
            {[...Array(10).keys()].map(i => {
              const on = selected.has(i)
              return (
                <button
                  key={i}
                  onClick={() => toggleProp(i)}
                  className={on ? 'prop-toggle-on' : 'prop-toggle-off'}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderRadius: 10,
                    border: '1px solid',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: 18, lineHeight: 1 }}>{PROPERTIES.emoji[i]}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{PROPERTIES.short[i]}</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>{PROPERTIES.sport[i]}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, fontWeight: 600 }}>SIS {SIS[i].toFixed(1)}</div>
                    <div style={{ fontSize: 10, opacity: 0.7 }}>{fmtAED(INVESTMENT[i])}</div>
                  </div>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    background: on ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                  }}>
                    {on && <span style={{ fontSize: 11, color: '#0A1628', fontWeight: 900 }}>✓</span>}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* RIGHT: Live results */}
        <div className="xl:col-span-2 flex flex-col gap-5">
          {selected.size === 0 ? (
            <div className="card p-8 text-center" style={{ color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Select at least one property to see results</div>
            </div>
          ) : (
            <>
              {/* PIS Total hero */}
              <div className="card p-6">
                <div className="flex items-center gap-6">
                  <div style={{ position: 'relative', width: 96, height: 96, flexShrink: 0 }}>
                    <ScoreRing value={result.total} max={100} size={96} strokeWidth={8} color="var(--gold)" />
                    <div style={{
                      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-playfair)', lineHeight: 1 }}>
                        {result.total.toFixed(1)}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>/ 100</div>
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Portfolio Impact Score
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)', marginTop: 4 }}>
                      {result.properties.join(' · ')}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                      {result.n} properties · {result.calMonths}/12 months · {result.geoCount}/8 regions
                    </div>
                  </div>
                </div>
              </div>

              {/* PIS Component breakdown */}
              <div className="card p-5">
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
                  Score Breakdown
                </div>
                <div className="flex flex-col gap-3">
                  {COMP_CONFIG.map(comp => (
                    <div key={comp.key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 130, fontSize: 12, color: 'var(--text-secondary)', flexShrink: 0 }}>{comp.label}</div>
                      <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%',
                          width: `${Math.min((result[comp.key] / comp.max) * 100, 100)}%`,
                          background: comp.color,
                          borderRadius: 4,
                          transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                        }} />
                      </div>
                      <div style={{ width: 60, textAlign: 'right', fontSize: 13, fontWeight: 700, color: comp.color, flexShrink: 0 }}>
                        {result[comp.key].toFixed(2)} <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: 11 }}>/ {comp.max}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Portfolio Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Total Investment',    value: fmtAED(result.inv),   color: 'var(--text-primary)' },
                  { label: 'Broadcast Value',     value: fmtAED(result.bcast), color: 'var(--gold)' },
                  { label: 'Broadcast ROI',       value: `${result.broadcastROI.toFixed(1)}x`, color: '#70AD47' },
                  { label: 'De-dup TAM',          value: fmtNum(result.dedupTam), color: 'var(--navy-light)' },
                  { label: 'TAM Coverage',        value: `${result.tamPct}%`,  color: 'var(--navy-light)' },
                  { label: 'Audience Quality',    value: result.wAqi.toFixed(1), color: '#E8C96E' },
                  { label: 'Calendar Coverage',   value: `${result.calMonths}/12 months`, color: '#9B59B6' },
                  { label: 'Geo Regions',         value: `${result.geoCount}/8 regions`, color: '#70AD47' },
                ].map(m => (
                  <div key={m.label} className="card p-3">
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: m.color, marginTop: 4, fontFamily: 'var(--font-playfair)' }}>{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Synergy Status */}
              <div className="card p-5">
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                  Synergy Status
                </div>
                <div className="flex flex-col gap-2">
                  {SYNERGIES.map(({ pair, pts, label, rationale }) => {
                    const unlocked = pair.every(p => selected.has(p))
                    const missing  = pair.filter(p => !selected.has(p))
                    return (
                      <div
                        key={label}
                        className={unlocked ? 'syn-unlocked' : 'syn-locked'}
                        style={{
                          border: '1px solid',
                          borderRadius: 8,
                          padding: '8px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span style={{ fontSize: 16 }}>{unlocked ? '✅' : '🔒'}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>
                            {label}
                            <span style={{ fontWeight: 400, fontSize: 11, marginLeft: 6, opacity: 0.8 }}>+{pts} pts</span>
                          </div>
                          <div style={{ fontSize: 11, opacity: 0.7 }}>
                            {unlocked ? rationale : `Add ${missing.map(p => PROPERTIES.short[p]).join(', ')} to unlock`}
                          </div>
                        </div>
                        <div style={{ fontSize: 18, fontWeight: 800, color: unlocked ? '#A8D88A' : 'rgba(255,255,255,0.15)', minWidth: 40, textAlign: 'right' }}>
                          {unlocked ? `+${pts}` : '—'}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* What to add next */}
              {gains.length > 0 && (
                <div className="card p-5">
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
                    ⚡ Biggest PIS Gains (Add Next)
                  </div>
                  <div className="flex flex-col gap-2">
                    {gains.slice(0, 5).map(({ idx, gain }) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '7px 10px', borderRadius: 8,
                          background: 'rgba(255,255,255,0.03)',
                          cursor: 'pointer',
                        }}
                        onClick={() => toggleProp(idx)}
                      >
                        <span style={{ fontSize: 16 }}>{PROPERTIES.emoji[idx]}</span>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{PROPERTIES.short[idx]}</span>
                          <span style={{ color: 'var(--text-secondary)', fontSize: 11, marginLeft: 6 }}>{PROPERTIES.sport[idx]}</span>
                        </div>
                        <span style={{ color: fmtAED(INVESTMENT[idx]), fontSize: 11, color: 'var(--text-secondary)' }}>
                          {fmtAED(INVESTMENT[idx])}
                        </span>
                        <span style={{
                          background: 'rgba(112,173,71,0.2)',
                          border: '1px solid rgba(112,173,71,0.4)',
                          color: '#A8D88A',
                          padding: '2px 8px',
                          borderRadius: 10,
                          fontSize: 12,
                          fontWeight: 700,
                          minWidth: 55,
                          textAlign: 'center',
                        }}>
                          +{gain.toFixed(1)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
