// ─── CORE PROPERTY DATA ───────────────────────────────────────────────────────
export const N = 10

export const PROPERTIES = {
  short: ['NBA', 'Tennis', 'F1', 'Golf', 'SailGP', 'FIFA', 'Cricket', 'Badminton', 'NFL', 'Equestrian'],
  full: [
    'NBA (3 teams + Finals + US Rights)',
    'Tennis (Roland Garros, Wimbledon)',
    'F1 (McLaren)',
    'Golf (PGA, DP World)',
    'SailGP UAE Team',
    'FIFA World Cup (2026 + 2030)',
    'Cricket (ICC + IPL)',
    'Badminton (BWF League + China Open)',
    'NFL Superbowl Spot',
    'Equestrian (Royal Ascot / Kentucky Derby)',
  ],
  sport: ['Basketball', 'Tennis', 'Motorsport', 'Golf', 'Sailing', 'Football', 'Cricket', 'Badminton', 'American Football', 'Equestrian'],
  emoji: ['🏀', '🎾', '🏎️', '⛳', '⛵', '⚽', '🏏', '🏸', '🏈', '🐴'],
  deal_type: [
    'Annual & Recurring', 'Annual & Recurring', 'Annual & Recurring',
    'Annual & Recurring', 'Annual & Recurring', '2026 + 2030 World Cup',
    'Annual & Recurring', 'Annual & Recurring', 'Annual & Recurring', 'Annual & Recurring',
  ],
}

// Investment (AED)
export const INVESTMENT = [
  360_000_000, 180_000_000, 110_000_000, 110_000_000, 15_000_000,
  150_000_000,  30_000_000,  30_000_000,  40_000_000, 20_000_000,
]

// Broadcast Media Value (AED p.a.)
export const BROADCAST = [
  1_200_000_000, 550_000_000, 400_000_000, 250_000_000, 35_000_000,
  2_500_000_000, 220_000_000,  55_000_000, 120_000_000, 35_000_000,
]

// Social Media Reach (total followers)
export const SOCIAL = [
  195_000_000, 45_000_000, 30_000_000, 25_000_000,  1_000_000,
   80_000_000, 50_000_000,  5_000_000, 60_000_000,  1_000_000,
]

// GWI TAM — global internet users who follow/are interested
export const GWI_TAM = [
  874_016_237, 483_851_325, 192_255_864, 209_332_904, 43_872_555,
  997_047_691, 365_973_425, 257_209_161, 506_681_155, 175_231_836,
]
export const GLOBAL_INTERNET = 3_238_410_247

// Audience Quality Index (GWI composite: income/edu/C-suite, indexed vs 100)
export const AQI = [139.85, 173.60, 170.75, 185.55, 119.75, 132.90, 157.00, 108.35, 153.90, 143.10]

// Individual SIS Scores (AHP model)
export const SIS = [61.8, 34.8, 24.2, 22.1, 5.7, 74.0, 32.5, 13.0, 32.9, 16.4]

// Regional Impact Scores (peak single home market)
export const RIS = [58.6, 65.6, 41.5, 33.6, 10.6, 100.0, 93.8, 64.2, 91.9, 27.8]
export const RIS_MARKET = [
  'USA', 'UK (Wimbledon)', 'UK', 'USA', 'UK',
  'Morocco', 'India', 'China/SE Asia', 'USA (Super Bowl)', 'UK (Royal Ascot)',
]

// Calendar months with major events (1=Jan … 12=Dec)
export const CALENDAR = [
  new Set([10, 11, 12, 1, 2, 3, 4, 5, 6]),      // NBA
  new Set([5, 6, 7]),                              // Tennis
  new Set([3, 4, 5, 6, 7, 8, 9, 10, 11]),        // F1
  new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), // Golf
  new Set([1, 2, 3, 4, 5, 6, 8, 9, 10, 11]),    // SailGP
  new Set([6, 7, 11, 12]),                         // FIFA
  new Set([2, 3, 4, 5, 10, 11, 12]),             // Cricket
  new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), // Badminton
  new Set([9, 10, 11, 12, 1, 2]),                // NFL
  new Set([5, 6]),                                 // Equestrian
]

// Geographic macro-regions
export const GEO_REGION_NAMES = [
  'N.America', 'S.America', 'Europe', 'MENA', 'S.Asia', 'E.Asia', 'SE.Asia', 'Sub-Sah.Africa',
]
export const GEO = [
  new Set([0, 2, 3, 5]),           // NBA
  new Set([0, 2, 3, 5]),           // Tennis
  new Set([0, 1, 2, 3, 5, 6]),    // F1
  new Set([0, 2, 3, 5]),           // Golf
  new Set([0, 2, 3, 6]),           // SailGP
  new Set([0, 1, 2, 3, 4, 5, 6, 7]), // FIFA (all 8)
  new Set([2, 3, 4, 6, 7]),       // Cricket
  new Set([2, 4, 5, 6]),          // Badminton
  new Set([0, 2]),                 // NFL
  new Set([0, 2, 3]),              // Equestrian
]

// Synergy pairings — bonus PIS points when both in portfolio
export const SYNERGIES = [
  { pair: [0, 8], pts: 2.5, label: 'NBA + NFL',           rationale: 'N. American sports duopoly' },
  { pair: [5, 6], pts: 3.0, label: 'FIFA + Cricket',      rationale: 'Global football + South Asian/Commonwealth reach' },
  { pair: [3, 1], pts: 1.5, label: 'Golf + Tennis',       rationale: 'HNWI audience trifecta — shared premium demographics' },
  { pair: [3, 2], pts: 1.0, label: 'Golf + F1',           rationale: 'C-suite/HNWI pairing — identical luxury sponsor space' },
  { pair: [6, 7], pts: 2.0, label: 'Cricket + Badminton', rationale: 'Asian market dominance — India, China, SE Asia' },
]

// Pre-computed full-portfolio constants
export const FULL_BCAST = BROADCAST.reduce((a, b) => a + b, 0)
export const FULL_INV   = INVESTMENT.reduce((a, b) => a + b, 0)
export const FULL_AQI_WEIGHTED =
  INVESTMENT.reduce((s, inv, i) => s + inv * AQI[i], 0) / FULL_INV

// Preset scenarios
export const PRESET_SCENARIOS = {
  'Full Portfolio':            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  'Flagship 3 (FIFA+NBA+NFL)': [5, 0, 8],
  'Premium Quartet':           [3, 1, 2, 9],
  'Mass Reach 5':              [5, 0, 8, 6, 7],
  'Asian Dominance':           [5, 6, 7, 2],
  'Americas + Europe':         [0, 8, 1, 3, 2],
  'Heritage Sports':           [3, 1, 9, 4],
  'MENA Optimised':            [5, 0, 3, 1, 6],
}
