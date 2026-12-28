// Generates ultra-minimal chanhdai.com-inspired dark and light SVGs into assets/.
// Run: node scripts/generate.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets')
mkdirSync(out, { recursive: true })

const SANS = "'Geist', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

const themes = {
  light: {
    bg: '#FFFFFF',
    surface: '#FAFAFA',
    border: '#E4E4E7',
    borderStrong: '#D4D4D8',
    hatch: '#E4E4E7',
    text: '#09090B',
    secondary: '#52525B',
    muted: '#71717A',
    faint: '#A1A1AA',
    activeDot: '#2563EB',
    idleDot: '#A1A1AA',
    chipBg: '#FAFAFA',
    chipBorder: '#E4E4E7',
  },
  dark: {
    bg: '#09090B',
    surface: '#111113',
    border: '#27272A',
    borderStrong: '#3F3F46',
    hatch: '#27272A',
    text: '#FAFAFA',
    secondary: '#A1A1AA',
    muted: '#71717A',
    faint: '#52525B',
    activeDot: '#3B82F6',
    idleDot: '#52525B',
    chipBg: '#111113',
    chipBorder: '#27272A',
  },
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function wrap(text, maxChars, maxLines) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    const candidate = line ? `${line} ${word}` : word
    if (candidate.length > maxChars) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)
  if (lines.length > maxLines) {
    throw new Error(`Text wrapped to ${lines.length} lines (max ${maxLines}): ${text}`)
  }
  return lines
}

function doc(w, h, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-labelledby="t">
  <title id="t">${esc(title)}</title>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
  </style>
  ${body}
</svg>
`
}

function hatchPattern(id, color, size = 8) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="${size}" stroke="${color}" stroke-width="1" />
    </pattern>`
}

function crosshair(x, y, color) {
  return `<path d="M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}" stroke="${color}" stroke-width="1" />`
}

function headerSvg(t, mode) {
  const W = 900
  const H = 264
  const patId = `hatch-h-${mode}`
  const pillText = 'Open to internships, junior roles & freelance'
  const pillW = Math.round(pillText.length * 6.65) + 34

  return doc(
    W,
    H,
    'Muhammad Fahim — Full-Stack Developer & Software Engineer. CS Student at COMSATS Abbottabad. Open to internships, junior roles & freelance.',
    `<defs>
    ${hatchPattern(patId, t.hatch, 8)}
  </defs>

  <!-- Outer architectural frame -->
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />

  <!-- Top blueprint dimension bar (y: 0..24) -->
  <rect x="1" y="1" width="${W - 2}" height="23" fill="url(#${patId})" />
  <line x1="0" y1="24.5" x2="${W}" y2="24.5" stroke="${t.border}" stroke-width="1" />
  <rect x="${W / 2 - 42}" y="4" width="84" height="17" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
  <text x="${W / 2}" y="15.5" text-anchor="middle" class="mono" font-size="9.5" fill="${t.muted}">← 900 →</text>

  <!-- Blueprint monogram banner (y: 24..108) -->
  <line x1="24.5" y1="24" x2="24.5" y2="108" stroke="${t.border}" stroke-width="1" />
  <line x1="${W - 24.5}" y1="24" x2="${W - 24.5}" y2="108" stroke="${t.border}" stroke-width="1" />
  ${crosshair(24.5, 24.5, t.borderStrong)}
  ${crosshair(W - 24.5, 24.5, t.borderStrong)}
  ${crosshair(24.5, 108.5, t.borderStrong)}
  ${crosshair(W - 24.5, 108.5, t.borderStrong)}

  <!-- Subtle centered architectural wireframe MF mark -->
  <g transform="translate(${W / 2 - 42} 40)">
    <!-- Subtle bounding guide box -->
    <rect x="-10" y="-6" width="104" height="62" stroke="${t.border}" stroke-width="1" stroke-dasharray="2 3" />
    <!-- Geometric M (extruded architectural wireframe) -->
    <path d="M6 46V6L22 28L38 6V46" stroke="${t.text}" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter" />
    <path d="M10 46V13L22 30L34 13V46" stroke="${t.faint}" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter" opacity="0.55" />
    <!-- Geometric F -->
    <path d="M52 46V6H78M52 25H73" stroke="${t.text}" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter" />
    <rect x="72" y="40" width="6" height="6" fill="${t.text}" />
  </g>

  <line x1="0" y1="108.5" x2="${W}" y2="108.5" stroke="${t.border}" stroke-width="1" />

  <!-- Identity row (y: 108..184) -->
  <text x="24" y="142" class="sans" font-size="24" font-weight="600" letter-spacing="-0.6" fill="${t.text}">Muhammad Fahim</text>
  <!-- Subtle verified mark -->
  <g transform="translate(218 126)">
    <circle cx="8" cy="8" r="7" fill="${t.activeDot}" />
    <path d="M5 8.2L7.1 10.3L11.2 6" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <text x="24" y="166" class="mono" font-size="12" fill="${t.secondary}">Full-Stack Developer &amp; Software Engineer — web apps, Flutter &amp; AI tools.</text>

  <!-- Minimal availability tag -->
  <g transform="translate(${W - pillW - 24} 123)">
    <rect x="0.5" y="0.5" width="${pillW - 1}" height="25" rx="3" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
    <circle cx="13" cy="13" r="3" fill="${t.activeDot}" />
    <text x="23" y="16.5" class="mono" font-size="10.5" fill="${t.secondary}">${esc(pillText)}</text>
  </g>

  <line x1="0" y1="184.5" x2="${W}" y2="184.5" stroke="${t.border}" stroke-width="1" />

  <!-- 2-column hairline info grid (y: 184..240) -->
  <line x1="${W / 2 + 0.5}" y1="184" x2="${W / 2 + 0.5}" y2="240" stroke="${t.border}" stroke-width="1" />
  <line x1="0" y1="212.5" x2="${W}" y2="212.5" stroke="${t.border}" stroke-width="1" />

  <!-- Cell 1,1: Education -->
  <g transform="translate(24 191)">
    <rect x="0.5" y="0.5" width="14" height="14" rx="2" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <path d="M4 7.5L7.5 5.5L11 7.5L7.5 9.5L4 7.5Z" stroke="${t.muted}" stroke-width="1" />
    <text x="23" y="11" class="mono" font-size="11" fill="${t.secondary}">CS Student · COMSATS Abbottabad (2028)</text>
  </g>

  <!-- Cell 1,2: Website -->
  <g transform="translate(${W / 2 + 24} 191)">
    <rect x="0.5" y="0.5" width="14" height="14" rx="2" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <circle cx="7.5" cy="7.5" r="3.5" stroke="${t.muted}" stroke-width="1" />
    <text x="23" y="11" class="mono" font-size="11" fill="${t.text}">mfahim.dev ↗</text>
  </g>

  <!-- Cell 2,1: Focus / Location -->
  <g transform="translate(24 219)">
    <rect x="0.5" y="0.5" width="14" height="14" rx="2" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <path d="M5 5.5L7.5 7.5L5 9.5M8.2 9.5H10.5" stroke="${t.muted}" stroke-width="1" stroke-linecap="square" />
    <text x="23" y="11" class="mono" font-size="11" fill="${t.secondary}">Pakistan · MERN, Next.js &amp; Flutter</text>
  </g>

  <!-- Cell 2,2: Email -->
  <g transform="translate(${W / 2 + 24} 219)">
    <rect x="0.5" y="0.5" width="14" height="14" rx="2" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />
    <path d="M4 5.5H11V10H4V5.5ZM4 5.5L7.5 8L11 5.5" stroke="${t.muted}" stroke-width="1" />
    <text x="23" y="11" class="mono" font-size="11" fill="${t.secondary}">hello@mfahim.dev</text>
  </g>

  <line x1="0" y1="240.5" x2="${W}" y2="240.5" stroke="${t.border}" stroke-width="1" />

  <!-- Bottom 45-degree diagonal hatched divider strip (y: 240..264) -->
  <rect x="1" y="241" width="${W - 2}" height="22" fill="url(#${patId})" />`,
  )
}

const projects = [
  {
    index: '01',
    file: 'card-salon-booking',
    title: 'Salon booking platform',
    category: 'CLIENT PROJECT',
    status: 'Demo live',
    active: true,
    summary: 'Bilingual (EN/IT) booking with atomic slot claims, email verification, and a 2FA dashboard.',
    stack: ['React', 'Express', 'MongoDB'],
  },
  {
    index: '02',
    file: 'card-whatsapp',
    title: 'WhatsApp AI assistant',
    category: 'PRODUCT',
    status: 'In development',
    active: true,
    summary: 'Grounded EN/UR/Roman Urdu assistant with lead pipeline, live SSE inbox, and staff takeover.',
    stack: ['Next.js', 'Redis', 'Claude API'],
  },
  {
    index: '03',
    file: 'card-swapspace',
    title: 'SwapSpace',
    category: 'CAMPUS PLATFORM',
    status: 'Live beta',
    active: true,
    summary: 'Campus resource &amp; skill exchange with verified student auth and explainable matching.',
    stack: ['TypeScript', 'Prisma', 'PostgreSQL'],
  },
  {
    index: '04',
    file: 'card-edupulse',
    title: 'EduPulse',
    category: 'COURSEWORK',
    status: 'Completed',
    active: false,
    summary: 'Hardened PHP &amp; MySQL learning management system backed by 133 CI tests in Docker.',
    stack: ['PHP 8.2', 'MySQL', 'Docker'],
  },
]

function projectCardSvg(t, p) {
  const W = 442
  const H = 156
  // Unescape &amp; only for wrapping length calculation
  const rawSummary = p.summary.replace(/&amp;/g, '&')
  const lines = wrap(rawSummary, 55, 2)
  const dotColor = p.active ? t.activeDot : t.idleDot

  let chipX = 20
  const chips = p.stack
    .map((item) => {
      const cw = Math.round(item.length * 6.3) + 14
      const el = `<g transform="translate(${chipX} 122)">
    <rect x="0.5" y="0.5" width="${cw - 1}" height="20" rx="3" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
    <text x="${cw / 2}" y="13.5" text-anchor="middle" class="mono" font-size="10" fill="${t.secondary}">${esc(item)}</text>
  </g>`
      chipX += cw + 6
      return el
    })
    .join('\n  ')

  if (chipX > W - 56) {
    throw new Error(`Chips overflow arrow area on "${p.title}" (end=${chipX}, max=${W - 56})`)
  }

  return doc(
    W,
    H,
    `${p.title} (${p.status}) — ${rawSummary}`,
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />

  <!-- Top meta bar -->
  <line x1="0" y1="32.5" x2="${W}" y2="32.5" stroke="${t.border}" stroke-width="1" />
  <text x="20" y="20" class="mono" font-size="10" letter-spacing="0.6" fill="${t.faint}">${p.index}</text>
  <text x="38" y="20" class="mono" font-size="10" letter-spacing="0.7" fill="${t.muted}">${esc(p.category)}</text>

  <g transform="translate(${W - 20} 16.5)">
    <text x="0" y="3.5" text-anchor="end" class="mono" font-size="10" fill="${t.muted}">${esc(p.status)}</text>
    <circle cx="${-(Math.round(p.status.length * 6.1) + 9)}" cy="0" r="2.75" fill="${dotColor}" />
  </g>

  <!-- Title -->
  <text x="20" y="60" class="sans" font-size="16.5" font-weight="600" letter-spacing="-0.35" fill="${t.text}">${esc(p.title)}</text>

  <!-- Description (2 crisp lines) -->
  ${lines
    .map(
      (line, idx) =>
        `<text x="20" y="${83 + idx * 18}" class="sans" font-size="12.5" fill="${t.secondary}">${esc(line)}</text>`,
    )
    .join('\n  ')}

  <!-- Stack chips -->
  ${chips}

  <!-- Minimal arrow cue -->
  <text x="${W - 20}" y="136" text-anchor="end" class="mono" font-size="12.5" fill="${t.muted}">↗</text>`,
  )
}

const stackRows = [
  ['01', 'Frontend', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']],
  ['02', 'Backend & Data', ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma', 'Redis', 'PHP', 'MySQL']],
  ['03', 'Mobile & AI', ['Flutter', 'Claude API', 'WhatsApp Cloud API', 'Supabase']],
  ['04', 'Languages', ['TypeScript', 'JavaScript', 'Java', 'C', 'C#', 'Python', 'SQL']],
]

function stackCardSvg(t, mode) {
  const W = 900
  const H = 216
  const patId = `hatch-s-${mode}`
  const labelColW = 190

  const rows = stackRows
    .map(([num, group, items], rowIdx) => {
      const rowTop = 34 + rowIdx * 40
      const textY = rowTop + 24
      let x = labelColW + 16
      const chips = items
        .map((item) => {
          const cw = Math.round(item.length * 6.45) + 16
          const chip = `<g transform="translate(${x} ${rowTop + 9})">
      <rect x="0.5" y="0.5" width="${cw - 1}" height="21" rx="3" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
      <text x="${cw / 2}" y="14" text-anchor="middle" class="mono" font-size="10.2" fill="${t.secondary}">${esc(item)}</text>
    </g>`
          x += cw + 7
          return chip
        })
        .join('\n    ')

      if (x > W - 16) {
        throw new Error(`Stack chips overflow on "${group}" (end=${x}, max=${W - 16})`)
      }

      const divider = `<line x1="0" y1="${rowTop + 40.5}" x2="${W}" y2="${rowTop + 40.5}" stroke="${t.border}" stroke-width="1" />`

      return `<text x="20" y="${textY}" class="mono" font-size="10.5" fill="${t.faint}">${num}</text>
    <text x="44" y="${textY}" class="sans" font-size="12.5" font-weight="500" fill="${t.text}">${esc(group)}</text>
    ${chips}
    ${divider}`
    })
    .join('\n  ')

  return doc(
    W,
    H,
    'Technical stack: Frontend, Backend & Data, Mobile & AI, and Languages.',
    `<defs>
    ${hatchPattern(patId, t.hatch, 8)}
  </defs>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />

  <!-- Top header bar (y: 0..34) -->
  <line x1="0" y1="34.5" x2="${W}" y2="34.5" stroke="${t.border}" stroke-width="1" />
  <text x="20" y="21" class="mono" font-size="10" letter-spacing="0.9" fill="${t.muted}">STACK</text>
  <text x="${W - 20}" y="21" text-anchor="end" class="mono" font-size="10" letter-spacing="0.5" fill="${t.faint}">SHIPPED IN PRODUCTION</text>

  <!-- Vertical column hairline -->
  <line x1="${labelColW + 0.5}" y1="34" x2="${labelColW + 0.5}" y2="194" stroke="${t.border}" stroke-width="1" />

  ${rows}

  <!-- Bottom 45-degree diagonal hatched strip (y: 194..216) -->
  <rect x="1" y="195" width="${W - 2}" height="20" fill="url(#${patId})" />
  <rect x="${W / 2 - 46}" y="197" width="92" height="16" fill="${t.bg}" stroke="${t.border}" stroke-width="1" />
  <text x="${W / 2}" y="208" text-anchor="middle" class="mono" font-size="9.5" fill="${t.muted}">mfahim.dev</text>`,
  )
}

for (const [mode, t] of Object.entries(themes)) {
  writeFileSync(join(out, `header-${mode}.svg`), headerSvg(t, mode))
  for (const p of projects) {
    writeFileSync(join(out, `${p.file}-${mode}.svg`), projectCardSvg(t, p))
  }
  writeFileSync(join(out, `stack-${mode}.svg`), stackCardSvg(t, mode))
}

console.log('Generated 12 ultra-minimal SVGs in assets/')
