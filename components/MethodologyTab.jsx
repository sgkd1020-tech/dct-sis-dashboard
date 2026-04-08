'use client'
import { SYNERGIES } from '../lib/data'

const AHP_ROWS = [
  { criterion: 'Broadcast Media Value', weight: '37.0%', source: 'Proprietary annual estimates (AED)', highlight: true },
  { criterion: 'TAM Coverage',          weight: '23.2%', source: 'GWI Universe — internet users who follow property' },
  { criterion: 'Social Media Reach',    weight: '17.8%', source: 'Combined public follower counts (IG/X/FB/YT/TT)' },
  { criterion: 'Audience Quality (AQI)',weight: '12.0%', source: 'GWI indices: Income Highest, HNW, Postgrad, C-Suite' },
  { criterion: 'Investment Efficiency', weight:  '6.2%', source: 'GWI TAM / AED investment' },
  { criterion: 'Portfolio Amplification',weight:  '3.9%', source: 'Expert assessment of unique audience contribution' },
]

const RIS_ROWS = [
  { component: 'Fan Penetration (GWI)',        max: '40', benchmark: 'FIFA World Cup in Morocco = 70.4% (highest observed)' },
  { component: 'Peak Event Broadcast Share',   max: '40', benchmark: 'NFL Super Bowl USA = 48% (highest annual single event)' },
  { component: 'Cultural / Prestige Premium',  max: '20', benchmark: 'Expert assessment of national identity significance' },
]

const PIS_ROWS = [
  { component: 'Audience Reach',       max: '25', driver: 'De-dup TAM → 100% of global internet users (3.24B)' },
  { component: 'Broadcast Power',      max: '20', driver: 'Combined broadcast value = AED 5.37B p.a. (full portfolio)' },
  { component: 'Audience Quality',     max: '15', driver: 'Inv-weighted GWI index: income, education, C-suite' },
  { component: 'Calendar Coverage',    max: '15', driver: '12/12 months — full year-round presence' },
  { component: 'Geographic Diversity', max: '10', driver: '8/8 macro-regions: NA, SA, Europe, MENA, S.Asia, E.Asia, SE.Asia, Africa' },
  { component: 'Synergy Bonuses',      max: '10', driver: '5 strategic pairings unlock bonus pts' },
  { component: 'Sport Diversity',      max:  '5', driver: '10 distinct sports = 5 pts' },
]

const KEY_FINDINGS = [
  {
    num: '1',
    title: 'FIFA World Cup',
    text: 'Scores 74.0 SIS globally — the only property to simultaneously rank in the top tier for broadcast value (AED 2.5B), audience reach (997M GWI), and geographic coverage (all 8 macro-regions).',
    color: 'var(--gold)',
  },
  {
    num: '2',
    title: 'NFL Super Bowl',
    text: 'Has the sharpest Global vs Regional contrast: 32.9 SIS globally but 91.9 RIS in the USA — illustrating why regional reading is essential for properties with concentrated home-market dominance.',
    color: 'var(--navy-light)',
  },
  {
    num: '3',
    title: 'Golf & F1',
    text: 'Punch above their weight on Audience Quality (AQI 185.6 and 170.8 vs global average 100) — making them strategically critical for C-suite/HNWI brand positioning regardless of raw reach.',
    color: '#E8C96E',
  },
  {
    num: '4',
    title: 'Cricket + Badminton',
    text: 'The Asian market gateway: combined they cover India, China, Malaysia, Japan, Indonesia — markets largely untouched by the other 8 properties. The synergy bonus (2.0 pts) reflects this unique contribution.',
    color: '#70AD47',
  },
  {
    num: '5',
    title: 'Full Portfolio = 100/100',
    text: 'The full portfolio uniquely delivers 12/12 calendar months, 8/8 global regions, all 5 synergy bonuses, 10 distinct sports, and de-duplicated TAM approaching 95% of global internet users.',
    color: '#FF6B35',
  },
]

function Table({ headers, rows, cellKey }) {
  return (
    <div className="card overflow-x-auto">
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.25)' }}>
            {headers.map(h => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              {cellKey(row, ri)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const td = (content, opts = {}) => (
  <td style={{ padding: '10px 14px', ...opts }}>{content}</td>
)

export default function MethodologyTab() {
  return (
    <div className="fade-up flex flex-col gap-8">
      {/* Data Foundation */}
      <div className="card p-5">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {[
            { label: 'Data Source', value: 'GWI Q1–Q4 2025' },
            { label: 'Countries', value: '30' },
            { label: 'Respondents', value: '960,316' },
            { label: 'Panel', value: 'All Internet Users + 24 country cuts' },
            { label: 'Properties Evaluated', value: '10' },
            { label: 'Total Investment', value: 'AED 1,045,000,000' },
          ].map(s => (
            <div key={s.label} style={{ minWidth: 140 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--gold)', marginTop: 3 }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage 1: SIS */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
          Stage 1 — Individual Sponsorship Impact Score (SIS)
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 14, lineHeight: 1.6 }}>
          Each property scored 0–100 across 6 global dimensions using the Analytic Hierarchy Process (AHP) — the consultancy-standard multi-criteria decision methodology (Saaty, 1980).
          Pairwise comparisons between all 6 criteria generate a mathematically derived weight set. <strong style={{ color: 'var(--text-primary)' }}>Consistency Ratio = 0.023</strong> (well within the 0.10 threshold).
        </p>
        <Table
          headers={['AHP Criterion', 'Weight', 'Primary Source']}
          rows={AHP_ROWS}
          cellKey={(row) => [
            td(<strong style={{ color: row.highlight ? 'var(--gold)' : 'var(--text-primary)' }}>{row.criterion}</strong>),
            td(<span style={{ color: 'var(--gold)', fontWeight: 700 }}>{row.weight}</span>),
            td(<span style={{ color: 'var(--text-secondary)' }}>{row.source}</span>),
          ]}
        />
      </div>

      {/* Stage 2: RIS */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
          Stage 2 — Regional Peak Score (RIS)
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 14, lineHeight: 1.6 }}>
          Each property is scored in its single best home market. This addresses a key limitation of global scoring: NFL Super Bowl scores modestly globally (32.9 SIS) but achieves 91.9 regionally in the USA — the highest-rated annual TV event in the world.
        </p>
        <Table
          headers={['Component', 'Max Pts', 'Benchmark']}
          rows={RIS_ROWS}
          cellKey={(row) => [
            td(<strong style={{ color: 'var(--text-primary)' }}>{row.component}</strong>),
            td(<span style={{ color: 'var(--gold)', fontWeight: 700 }}>{row.max}</span>),
            td(<span style={{ color: 'var(--text-secondary)' }}>{row.benchmark}</span>),
          ]}
        />
      </div>

      {/* Stage 3: PIS */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
          Stage 3 — Portfolio Impact Score (PIS)
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 14, lineHeight: 1.6 }}>
          The PIS measures the collective value of a portfolio of properties — it cannot be computed for a single property in isolation.
          Scored out of 100; by construction, only the full 10-property portfolio achieves the maximum. Every partial portfolio is penalised for what it is missing.
        </p>
        <Table
          headers={['Component', 'Max', 'What Drives It to Maximum']}
          rows={PIS_ROWS}
          cellKey={(row) => [
            td(<strong style={{ color: 'var(--text-primary)' }}>{row.component}</strong>),
            td(<span style={{ color: 'var(--gold)', fontWeight: 700 }}>{row.max}</span>),
            td(<span style={{ color: 'var(--text-secondary)' }}>{row.driver}</span>),
          ]}
        />
      </div>

      {/* Synergy Bonuses */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 14 }}>
          Synergy Bonuses
        </h3>
        <div className="flex flex-col gap-3">
          {SYNERGIES.map(({ label, pts, rationale }) => (
            <div key={label} className="card p-4" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 10,
                background: 'rgba(255,107,53,0.15)', border: '1px solid rgba(255,107,53,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, fontWeight: 800, color: '#FF6B35', flexShrink: 0,
              }}>+{pts}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{rationale}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Findings */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 14 }}>
          Key Findings
        </h3>
        <div className="flex flex-col gap-3">
          {KEY_FINDINGS.map(f => (
            <div key={f.num} className="card p-4" style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: `rgba(${f.color === 'var(--gold)' ? '201,168,76' : '46,117,182'},0.15)`,
                border: `1px solid ${f.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 800, color: f.color,
              }}>{f.num}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: f.color, marginBottom: 3 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assumptions */}
      <div className="card p-5" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)', marginBottom: 8 }}>
          Assumptions & Caveats
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          GWI data: Q1–Q4 2025 survey; internet users only (not total population). China not in GWI panel — Badminton China penetration estimated at ~28%.
          Broadcast values are annual equivalent estimates; FIFA WC values annualised across 2026+2030 deal life. Social media reach = combined public follower counts; organic reach ≠ paid.
          AHP weights derived from pairwise comparisons reflecting DCT&apos;s objective of global destination awareness; weights can be adjusted in the model.
          Synergy bonuses are qualitative assessments of strategic pairing value, not empirically measured.
        </p>
      </div>
    </div>
  )
}
