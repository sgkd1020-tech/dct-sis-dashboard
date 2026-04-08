import {
  N, INVESTMENT, BROADCAST, SOCIAL, GWI_TAM, GLOBAL_INTERNET,
  AQI, CALENDAR, GEO, SYNERGIES, FULL_BCAST, FULL_AQI_WEIGHTED,
  PROPERTIES,
} from './data'

/**
 * Compute the Portfolio Impact Score (PIS) for a given set of property indices.
 * Mirrors the Python compute_pis() function exactly.
 */
export function computePIS(indices) {
  const inc = new Set(indices)
  const n   = inc.size

  if (n === 0) {
    return {
      reach: 0, broadcast: 0, aqi: 0, calendar: 0, geo: 0, synergy: 0, diversity: 0,
      total: 0, inv: 0, bcast: 0, social: 0, rawTam: 0, dedupTam: 0,
      tamPct: 0, wAqi: 0, calMonths: 0, geoCount: 0, n: 0,
      synergyDetail: [], properties: [], broadcastROI: 0,
    }
  }

  const indArr = [...inc]
  const inv     = indArr.reduce((s, i) => s + INVESTMENT[i], 0)
  const bcast   = indArr.reduce((s, i) => s + BROADCAST[i],  0)
  const social  = indArr.reduce((s, i) => s + SOCIAL[i],     0)
  const rawTam  = indArr.reduce((s, i) => s + GWI_TAM[i],    0)

  // De-duplicated TAM (overlap correction)
  const overlap   = n > 1 ? 0.18 * (n - 1) / n : 0
  const dedupTam  = Math.min(Math.round(rawTam * (1 - overlap)), GLOBAL_INTERNET)

  // Investment-weighted AQI
  const wAqi = indArr.reduce((s, i) => s + INVESTMENT[i] * AQI[i], 0) / inv

  // Calendar months coverage
  const months = new Set()
  indArr.forEach(i => CALENDAR[i].forEach(m => months.add(m)))

  // Geographic region coverage
  const regions = new Set()
  indArr.forEach(i => GEO[i].forEach(r => regions.add(r)))

  // Synergy score
  let synScore = 0
  const synDetail = []
  SYNERGIES.forEach(({ pair, pts, label, rationale }) => {
    if (pair.every(p => inc.has(p))) {
      synScore += pts
      synDetail.push({ label, pts, rationale })
    }
  })

  // ── Component scores ──────────────────────────────────────────────
  const sReach = Math.min(dedupTam / GLOBAL_INTERNET * 25, 25)
  const sBcast = Math.min(bcast / FULL_BCAST * 20, 20)
  const sAqi   = Math.max(0, Math.min((wAqi - 100) / (FULL_AQI_WEIGHTED - 100) * 15, 15))
  const sCal   = (months.size / 12) * 15
  const sGeo   = (regions.size / 8)  * 10
  const sSyn   = synScore
  const sDiv   = (n / N) * 5
  const total  = Math.round(Math.min(sReach + sBcast + sAqi + sCal + sGeo + sSyn + sDiv, 100) * 10) / 10

  return {
    reach:     round2(sReach),
    broadcast: round2(sBcast),
    aqi:       round2(sAqi),
    calendar:  round2(sCal),
    geo:       round2(sGeo),
    synergy:   round2(sSyn),
    diversity: round2(sDiv),
    total,
    inv, bcast, social, rawTam, dedupTam,
    tamPct:       round1(dedupTam / GLOBAL_INTERNET * 100),
    wAqi:         round1(wAqi),
    calMonths:    months.size,
    geoCount:     regions.size,
    n,
    synergyDetail: synDetail,
    properties:    [...inc].sort((a, b) => a - b).map(i => PROPERTIES.short[i]),
    broadcastROI:  round1(bcast / inv),
  }
}

/** Compute all 1,023 non-empty combinations and return sorted by PIS descending */
export function computeAllCombinations() {
  const results = []
  for (let k = 1; k <= N; k++) {
    getCombinations(N, k).forEach(combo => {
      const m = computePIS(combo)
      results.push({
        nProperties: k,
        indices:     combo,
        properties:  m.properties,
        pisTotal:    m.total,
        pisReach:    m.reach,
        pisBroadcast:m.broadcast,
        pisAqi:      m.aqi,
        pisCalendar: m.calendar,
        pisGeo:      m.geo,
        pisSynergy:  m.synergy,
        pisDiversity:m.diversity,
        investment:  m.inv,
        broadcastValue: m.bcast,
        broadcastROI:   m.broadcastROI,
        tamDedup:    m.dedupTam,
        tamPct:      m.tamPct,
        aqiWeighted: m.wAqi,
        calMonths:   m.calMonths,
        geoRegions:  m.geoCount,
        synergyDetail: m.synergyDetail,
      })
    })
  }
  return results.sort((a, b) => b.pisTotal - a.pisTotal)
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function round1(v) { return Math.round(v * 10)  / 10 }
function round2(v) { return Math.round(v * 100) / 100 }

function getCombinations(n, k) {
  const result = []
  function helper(start, combo) {
    if (combo.length === k) { result.push([...combo]); return }
    for (let i = start; i < n; i++) {
      combo.push(i)
      helper(i + 1, combo)
      combo.pop()
    }
  }
  helper(0, [])
  return result
}

/** Format AED amounts compactly */
export function fmtAED(v) {
  if (v >= 1e9) return `AED ${(v / 1e9).toFixed(2)}B`
  if (v >= 1e6) return `AED ${Math.round(v / 1e6)}M`
  return `AED ${v.toLocaleString()}`
}

/** Format large integer compactly */
export function fmtNum(v) {
  if (v >= 1e9) return `${(v / 1e9).toFixed(2)}B`
  if (v >= 1e6) return `${(v / 1e6).toFixed(0)}M`
  return v.toLocaleString()
}
