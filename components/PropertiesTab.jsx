'use client'
import { useState } from 'react'
import { PROPERTIES, INVESTMENT, BROADCAST, GWI_TAM, SIS, RIS, RIS_MARKET, AQI, SOCIAL, GLOBAL_INTERNET } from '../lib/data'
import { fmtAED, fmtNum } from '../lib/scoring'

const SORT_OPTIONS = [
  { key: 'sis',   label: 'Global SIS' },
  { key: 'ris',   label: 'Regional RIS' },
  { key: 'tam',   label: 'TAM' },
  { key: 'bcast', label: 'Broadcast Value' },
  { key: 'inv',   label: 'Investment' },
  { key: 'aqi',   label: 'AQI' },
]

function ScoreBar({ value, max, color }) {
  return (
    <div className="score-bar-track w-full">
      <div
        className="score-bar-fill"
        style={{
          width: `${Math.min((value / max) * 100, 100)}%`,
          background: color,
        }}
      />
    </div>
  )
}

function ScoreBadge({ value, max, label, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-baseline">
        <span style={{ color: 'var(--text-secondary)', fontSize: 11, fontWeight: 500 }}>{label}</span>
        <span style={{ color, fontSize: 15, fontWeight: 700 }}>{value.toFixed(1)}</span>
      </div>
      <ScoreBar value={value} max={max} color={color} />
    </div>
  )
}

export default function PropertiesTab() {
  const [sortBy, setSortBy] = useState('sis')
  const [view, setView]     = useState('cards') // 'cards' | 'table'

  const indices = [...Array(10).keys()]

  const sorted = indices.slice().sort((a, b) => {
    const map = { sis: SIS, ris: RIS, tam: GWI_TAM, bcast: BROADCAST, inv: INVESTMENT, aqi: AQI }
    return map[sortBy][b] - map[sortBy][a]
  })

  // Portfolio-level headline stats
  const totalTAM   = Math.round(Math.min(GWI_TAM.reduce((s,v)=>s+v,0)*0.82, GLOBAL_INTERNET))
  const totalBcast = BROADCAST.reduce((s,v)=>s+v,0)
  const totalInv   = INVESTMENT.reduce((s,v)=>s+v,0)
  const avgSIS     = SIS.reduce((s,v)=>s+v,0) / SIS.length
  const avgRIS     = RIS.reduce((s,v)=>s+v,0) / RIS.length

  return (
    <div className="fade-up">
      {/* Headline stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Portfolio TAM', value: fmtNum(totalTAM), sub: `${((totalTAM/GLOBAL_INTERNET)*100).toFixed(0)}% of global internet`, color: 'var(--navy-light)' },
          { label: 'Total Broadcast Value', value: fmtAED(totalBcast), sub: 'Annual equivalent', color: 'var(--gold)' },
          { label: 'Avg Global SIS', value: avgSIS.toFixed(1), sub: 'Out of 100', color: '#E8C96E' },
          { label: 'Avg Regional RIS', value: avgRIS.toFixed(1), sub: 'Out of 100', color: '#70AD47' },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <div style={{ color: 'var(--text-secondary)', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {s.label}
            </div>
            <div style={{ color: s.color, fontSize: 26, fontWeight: 700, fontFamily: 'var(--font-playfair)', marginTop: 6 }}>
              {s.value}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 12, marginTop: 2 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          <span style={{ color: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}>SORT BY</span>
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.key}
              onClick={() => setSortBy(opt.key)}
              style={{
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 500,
                border: '1px solid',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: sortBy === opt.key ? 'var(--gold-muted)' : 'transparent',
                borderColor: sortBy === opt.key ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
                color: sortBy === opt.key ? 'var(--gold)' : 'var(--text-secondary)',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {['cards', 'table'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: '4px 14px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 500,
                border: '1px solid',
                cursor: 'pointer',
                background: view === v ? 'var(--gold-muted)' : 'transparent',
                borderColor: view === v ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
                color: view === v ? 'var(--gold)' : 'var(--text-secondary)',
              }}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Cards view */}
      {view === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sorted.map((i, rank) => (
            <div key={i} className="card p-5 flex flex-col gap-4 hover:border-gold-DEFAULT transition-all"
              style={{ borderColor: rank === 0 ? 'rgba(201,168,76,0.5)' : undefined }}>
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 22 }}>{PROPERTIES.emoji[i]}</span>
                    <span style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}>
                      {PROPERTIES.short[i]}
                    </span>
                    {rank === 0 && (
                      <span style={{ background: 'var(--gold-muted)', border: '1px solid var(--gold)', color: 'var(--gold)', fontSize: 10, padding: '1px 7px', borderRadius: 10, fontWeight: 600 }}>
                        #{rank+1}
                      </span>
                    )}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 12, marginTop: 2 }}>{PROPERTIES.sport[i]}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 11, marginTop: 1 }}>{PROPERTIES.full[i]}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>RIS Peak</div>
                  <div style={{ fontSize: 12, color: '#9BA8C0' }}>{RIS_MARKET[i]}</div>
                </div>
              </div>

              {/* Scores */}
              <div className="flex flex-col gap-3">
                <ScoreBadge value={SIS[i]}  max={100} label="Global SIS"      color="var(--navy-light)" />
                <ScoreBadge value={RIS[i]}  max={100} label="Regional RIS"    color="#70AD47" />
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>TAM</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: 15, fontWeight: 600, marginTop: 2 }}>{fmtNum(GWI_TAM[i])}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{((GWI_TAM[i]/GLOBAL_INTERNET)*100).toFixed(1)}% global</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Broadcast Value</div>
                  <div style={{ color: 'var(--gold)', fontSize: 15, fontWeight: 600, marginTop: 2 }}>{fmtAED(BROADCAST[i])}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{(BROADCAST[i]/INVESTMENT[i]).toFixed(1)}x ROI</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>AQI</div>
                  <div style={{ color: '#E8C96E', fontSize: 15, fontWeight: 600, marginTop: 2 }}>{AQI[i].toFixed(1)}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 11 }}>vs 100 global avg</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Investment</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: 15, fontWeight: 600, marginTop: 2 }}>{fmtAED(INVESTMENT[i])}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{PROPERTIES.deal_type[i]}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table view */}
      {view === 'table' && (
        <div className="card overflow-x-auto">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
                {['#','Property','Sport','Global SIS','Regional RIS','Peak Market','TAM','Broadcast Value','AQI','Investment','Bcast ROI'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((i, rank) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '10px 14px', color: 'var(--text-secondary)', fontWeight: 600 }}>{rank + 1}</td>
                  <td style={{ padding: '10px 14px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    <span style={{ marginRight: 6 }}>{PROPERTIES.emoji[i]}</span>
                    {PROPERTIES.short[i]}
                  </td>
                  <td style={{ padding: '10px 14px', color: 'var(--text-secondary)' }}>{PROPERTIES.sport[i]}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <span style={{ color: 'var(--navy-light)', fontWeight: 700 }}>{SIS[i].toFixed(1)}</span>
                    <div style={{ width: 60, marginTop: 3 }}><ScoreBar value={SIS[i]} max={100} color="var(--navy-light)" /></div>
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <span style={{ color: '#70AD47', fontWeight: 700 }}>{RIS[i].toFixed(1)}</span>
                    <div style={{ width: 60, marginTop: 3 }}><ScoreBar value={RIS[i]} max={100} color="#70AD47" /></div>
                  </td>
                  <td style={{ padding: '10px 14px', color: 'var(--text-secondary)', fontSize: 12, whiteSpace: 'nowrap' }}>{RIS_MARKET[i]}</td>
                  <td style={{ padding: '10px 14px', fontWeight: 500, whiteSpace: 'nowrap' }}>{fmtNum(GWI_TAM[i])}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--gold)', fontWeight: 500, whiteSpace: 'nowrap' }}>{fmtAED(BROADCAST[i])}</td>
                  <td style={{ padding: '10px 14px', color: '#E8C96E', fontWeight: 500 }}>{AQI[i].toFixed(1)}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{fmtAED(INVESTMENT[i])}</td>
                  <td style={{ padding: '10px 14px', color: 'var(--text-primary)', fontWeight: 600 }}>{(BROADCAST[i]/INVESTMENT[i]).toFixed(1)}x</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
