'use client'
import { useState, useMemo } from 'react'
import { computeAllCombinations, fmtAED, fmtNum } from '../lib/scoring'
import { PROPERTIES } from '../lib/data'

const COMP_COLORS = {
  Reach:     'var(--navy-light)',
  Broadcast: 'var(--gold)',
  Quality:   '#E8C96E',
  Calendar:  '#9B59B6',
  Geography: '#375623',
  Synergy:   '#FF6B35',
  Diversity: '#2E8B57',
}

function PISBar({ reach, broadcast, aqi, calendar, geo, synergy, diversity, total }) {
  const comps = [
    { label: 'Reach',     val: reach,     max: 25, color: COMP_COLORS.Reach },
    { label: 'Broadcast', val: broadcast, max: 20, color: COMP_COLORS.Broadcast },
    { label: 'Quality',   val: aqi,       max: 15, color: COMP_COLORS.Quality },
    { label: 'Calendar',  val: calendar,  max: 15, color: COMP_COLORS.Calendar },
    { label: 'Geography', val: geo,       max: 10, color: COMP_COLORS.Geography },
    { label: 'Synergy',   val: synergy,   max: 10, color: COMP_COLORS.Synergy },
    { label: 'Diversity', val: diversity, max:  5, color: COMP_COLORS.Diversity },
  ]
  return (
    <div style={{ display: 'flex', height: 8, width: '100%', borderRadius: 4, overflow: 'hidden', gap: 1, background: 'rgba(255,255,255,0.05)' }}>
      {comps.map(c => (
        <div
          key={c.label}
          title={`${c.label}: ${c.val.toFixed(1)}/${c.max}`}
          style={{
            height: '100%',
            width: `${Math.min((c.val / 100) * 100, 100)}%`,
            background: c.color,
            minWidth: c.val > 0 ? 2 : 0,
          }}
        />
      ))}
    </div>
  )
}

function PropertyTag({ name }) {
  const emoji = PROPERTIES.emoji[PROPERTIES.short.indexOf(name)] || '🏅'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      background: 'rgba(46,117,182,0.15)', border: '1px solid rgba(46,117,182,0.3)',
      borderRadius: 12, padding: '1px 8px', fontSize: 11, fontWeight: 500,
      color: '#BDD7EE', whiteSpace: 'nowrap',
    }}>
      {emoji} {name}
    </span>
  )
}

export default function Top10Tab() {
  const [filterN, setFilterN] = useState('all') // 'all' | 2..10
  const [showTop, setShowTop] = useState(10)

  const allCombos = useMemo(() => computeAllCombinations(), [])

  const filtered = useMemo(() => {
    if (filterN === 'all') return allCombos
    return allCombos.filter(c => c.nProperties === Number(filterN))
  }, [allCombos, filterN])

  const displayed = filtered.slice(0, showTop)

  const legendItems = [
    { label: 'Reach /25',     color: COMP_COLORS.Reach },
    { label: 'Broadcast /20', color: COMP_COLORS.Broadcast },
    { label: 'Quality /15',   color: COMP_COLORS.Quality },
    { label: 'Calendar /15',  color: COMP_COLORS.Calendar },
    { label: 'Geography /10', color: COMP_COLORS.Geography },
    { label: 'Synergy /10',   color: COMP_COLORS.Synergy },
    { label: 'Diversity /5',  color: COMP_COLORS.Diversity },
  ]

  return (
    <div className="fade-up">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span style={{ color: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}>
          FILTER BY # PROPERTIES
        </span>
        {['all', 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
          <button
            key={n}
            onClick={() => { setFilterN(n); setShowTop(10) }}
            style={{
              padding: '4px 12px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 500,
              border: '1px solid',
              cursor: 'pointer',
              background: filterN === n ? 'var(--gold-muted)' : 'transparent',
              borderColor: filterN === n ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
              color: filterN === n ? 'var(--gold)' : 'var(--text-secondary)',
            }}
          >
            {n === 'all' ? 'All' : n}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', color: 'var(--text-secondary)', fontSize: 12 }}>
          {filtered.length.toLocaleString()} total combinations
        </span>
      </div>

      {/* PIS Legend */}
      <div className="card p-3 mb-5 flex flex-wrap gap-3">
        <span style={{ color: 'var(--text-secondary)', fontSize: 11, fontWeight: 600, alignSelf: 'center' }}>PIS BREAKDOWN:</span>
        {legendItems.map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
            <span style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Ranked list */}
      <div className="flex flex-col gap-3">
        {displayed.map((combo, rank) => (
          <div
            key={rank}
            className="card p-4"
            style={{
              borderColor: rank === 0 ? 'rgba(201,168,76,0.5)' : undefined,
              background: rank === 0 ? 'rgba(201,168,76,0.05)' : undefined,
            }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Rank + Score */}
              <div style={{ minWidth: 80, textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  {rank === 0 ? '👑 Top' : `#${rank + 1}`}
                </div>
                <div style={{
                  fontSize: rank === 0 ? 32 : 26,
                  fontWeight: 700,
                  fontFamily: 'var(--font-playfair)',
                  color: rank === 0 ? 'var(--gold)' : 'var(--text-primary)',
                  lineHeight: 1,
                }}>
                  {combo.pisTotal.toFixed(1)}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>/ 100</div>
              </div>

              {/* Properties + bar */}
              <div style={{ flex: 1 }}>
                <div className="flex flex-wrap gap-1 mb-2">
                  {combo.properties.map(p => <PropertyTag key={p} name={p} />)}
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)', alignSelf: 'center', marginLeft: 4 }}>
                    ({combo.nProperties} properties)
                  </span>
                </div>
                <PISBar
                  reach={combo.pisReach}
                  broadcast={combo.pisBroadcast}
                  aqi={combo.pisAqi}
                  calendar={combo.pisCalendar}
                  geo={combo.pisGeo}
                  synergy={combo.pisSynergy}
                  diversity={combo.pisDiversity}
                  total={combo.pisTotal}
                />
                {combo.synergyDetail.length > 0 && (
                  <div style={{ marginTop: 5, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {combo.synergyDetail.map(s => (
                      <span key={s.label} style={{
                        fontSize: 10, fontWeight: 600,
                        background: 'rgba(255,107,53,0.15)',
                        border: '1px solid rgba(255,107,53,0.3)',
                        color: '#FF9B70',
                        borderRadius: 10, padding: '1px 7px',
                      }}>
                        ⚡ {s.label} (+{s.pts})
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ minWidth: 280 }}>
                {[
                  { label: 'Investment',  value: fmtAED(combo.investment),      color: 'var(--text-primary)' },
                  { label: 'Bcast Value', value: fmtAED(combo.broadcastValue),  color: 'var(--gold)' },
                  { label: 'Bcast ROI',   value: `${combo.broadcastROI.toFixed(1)}x`,  color: '#70AD47' },
                  { label: 'TAM',         value: fmtNum(combo.tamDedup),          color: 'var(--navy-light)' },
                ].map(m => (
                  <div key={m.label} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>{m.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: m.color, marginTop: 2 }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load more */}
      {filtered.length > showTop && (
        <div className="text-center mt-5">
          <button
            onClick={() => setShowTop(n => n + 10)}
            style={{
              background: 'var(--gold-muted)',
              border: '1px solid var(--gold-border)',
              color: 'var(--gold)',
              padding: '8px 24px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Load 10 More ({filtered.length - showTop} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
