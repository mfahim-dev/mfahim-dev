// Generates mfahim.dev-matched dark and light SVGs into assets/.
// Run: node scripts/generate.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets')
mkdirSync(out, { recursive: true })

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif"
const MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"

const themes = {
  dark: {
    bg: '#070A12',
    surface: '#0D121E',
    surface2: '#141C2D',
    border: '#1E293B',
    text: '#F3F6FC',
    muted: '#94A3B8',
    accent: '#38BDF8',
    accent2: '#818CF8',
    ok: '#34D399',
    chipBg: '#090D18',
    chipBorder: '#243247',
  },
  light: {
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    surface2: '#F1F5F9',
    border: '#E2E8F0',
    text: '#0F172A',
    muted: '#475569',
    accent: '#0369A1',
    accent2: '#4F46E5',
    ok: '#15803D',
    chipBg: '#F8FAFC',
    chipBorder: '#CBD5E1',
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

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

function headerSvg(t, mode) {
  const W = 900
  const H = 176
  const gradId = `hgrad-${mode}`
  const pillText = 'Open to internships, junior roles & freelance'
  const pillW = Math.round(pillText.length * 6.55) + 34

  return doc(
    W,
    H,
    'Muhammad Fahim — Full-Stack Developer & Software Engineer. Computer Science student at COMSATS Abbottabad. Open to internships, junior roles, and selected freelance projects.',
    `<defs>
    <linearGradient id="${gradId}" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.85" />
      <stop offset="50%" stop-color="${t.accent2}" stop-opacity="0.7" />
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0.2" />
    </linearGradient>
    <radialGradient id="glow-${mode}" cx="82%" cy="18%" r="48%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="${mode === 'dark' ? '0.13' : '0.07'}" />
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="clip-${mode}">
      <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" />
    </clipPath>
  </defs>

  <g clip-path="url(#clip-${mode})">
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${t.surface}" />
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="url(#glow-${mode})" />
    <rect x="0" y="0" width="${W}" height="3" fill="url(#${gradId})" />
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" stroke="${t.border}" stroke-width="1.25" />

  <!-- MF geometric brand mark (matches mfahim.dev favicon) -->
  <g transform="translate(32 42)">
    <rect x="0" y="0" width="56" height="56" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="1.25" />
    <g transform="scale(0.875)">
      <path d="M14 44V20L23.5 33.5L33 20V44" stroke="${t.text}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M40.5 44V20H51M40.5 31.5H49" stroke="${t.accent}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="50" cy="43" r="2.6" fill="${t.accent}" />
    </g>
  </g>

  <!-- Identity (calm 600 weight, no extra boldness) -->
  <text x="108" y="64" class="sans" font-size="26" font-weight="600" letter-spacing="-0.4" fill="${t.text}">Muhammad Fahim</text>
  <text x="108" y="90" class="sans" font-size="14.5" font-weight="500" fill="${t.accent}">Full-Stack Developer &amp; Software Engineer</text>
  <text x="32" y="132" class="sans" font-size="13.5" fill="${t.muted}">I build web apps, Flutter mobile apps, and business automation tools with clean interfaces and reliable backends.</text>
  <text x="32" y="153" class="mono" font-size="11.5" fill="${t.muted}">CS Student · COMSATS University Islamabad, Abbottabad Campus (2028)</text>

  <!-- Availability pill -->
  <g transform="translate(${W - pillW - 32} 36)">
    <rect x="0" y="0" width="${pillW}" height="30" rx="15" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
    <circle cx="15" cy="15" r="4" fill="${t.ok}" />
    <text x="27" y="19" class="sans" font-size="12" font-weight="500" fill="${t.text}">${esc(pillText)}</text>
  </g>

  <!-- Site mark -->
  <text x="${W - 32}" y="153" text-anchor="end" class="mono" font-size="12" font-weight="500" fill="${t.accent}">mfahim.dev ↗</text>`,
  )
}

const projects = [
  {
    file: 'card-salon-booking',
    title: 'Salon booking platform',
    category: 'Client project',
    status: 'Demo live',
    statusDot: 'ok',
    summary: 'Bilingual (EN/IT) appointment booking with atomic slot claims, email verification, and a 2FA studio dashboard.',
    stack: ['React', 'Express', 'MongoDB'],
  },
  {
    file: 'card-whatsapp',
    title: 'WhatsApp AI assistant',
    category: 'Product',
    status: 'In development',
    statusDot: 'accent',
    summary: 'Grounded WhatsApp assistant in English, Urdu, and Roman Urdu with lead pipeline, live SSE inbox, and staff takeover.',
    stack: ['Next.js', 'Redis', 'Claude API'],
  },
  {
    file: 'card-swapspace',
    title: 'SwapSpace',
    category: 'Campus platform',
    status: 'Live beta',
    statusDot: 'ok',
    summary: 'Campus resource and skill exchange with verified student sign-up, explainable matches, and stateful swap lifecycle.',
    stack: ['TypeScript', 'Prisma', 'PostgreSQL'],
  },
  {
    file: 'card-edupulse',
    title: 'EduPulse',
    category: 'Coursework',
    status: 'Completed',
    statusDot: 'accent2',
    summary: 'Hardened learning management system for courses, grading, and safe uploads backed by 133 CI tests in Docker.',
    stack: ['PHP 8.2', 'MySQL', 'Docker'],
  },
]

function projectCardSvg(t, p) {
  const W = 440
  const H = 200
  const lines = wrap(p.summary, 52, 3)
  const dotColor = t[p.statusDot]

  let chipX = 24
  const chips = p.stack
    .map((item) => {
      const cw = Math.round(item.length * 6.6) + 16
      const el = `<g transform="translate(${chipX} 156)">
    <rect x="0" y="0" width="${cw}" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
    <text x="${cw / 2}" y="15.5" text-anchor="middle" class="mono" font-size="10.5" fill="${t.muted}">${esc(item)}</text>
  </g>`
      chipX += cw + 7
      return el
    })
    .join('\n  ')

  if (chipX > W - 110) {
    throw new Error(`Chips overflow CTA area on "${p.title}" (end=${chipX}, max=${W - 110})`)
  }

  return doc(
    W,
    H,
    `${p.title} (${p.status}) — ${p.summary}`,
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

  <!-- Category + status row -->
  <text x="24" y="31" class="mono" font-size="11" fill="${t.accent}">${esc(p.category)}</text>
  <g transform="translate(${W - 24} 27)">
    <text x="0" y="4" text-anchor="end" class="sans" font-size="11.5" font-weight="500" fill="${t.muted}">${esc(p.status)}</text>
    <circle cx="${-(Math.round(p.status.length * 6.4) + 10)}" cy="0" r="3.5" fill="${dotColor}" />
  </g>

  <!-- Title (restrained 600 weight) -->
  <text x="24" y="61" class="sans" font-size="18.5" font-weight="600" letter-spacing="-0.25" fill="${t.text}">${esc(p.title)}</text>

  <!-- Description -->
  ${lines
    .map(
      (line, idx) =>
        `<text x="24" y="${87 + idx * 19}" class="sans" font-size="13" fill="${t.muted}">${esc(line)}</text>`,
    )
    .join('\n  ')}

  <!-- Stack chips -->
  ${chips}

  <!-- Subtle link cue -->
  <text x="${W - 24}" y="172" text-anchor="end" class="sans" font-size="11.5" font-weight="500" fill="${t.accent}">Case study ↗</text>`,
  )
}

const stackRows = [
  ['Frontend', ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']],
  ['Backend & data', ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma', 'Redis', 'PHP', 'MySQL']],
  ['Mobile & AI', ['Flutter', 'Claude API', 'WhatsApp Cloud API', 'Supabase']],
  ['Languages', ['TypeScript', 'JavaScript', 'Java', 'C', 'C#', 'Python', 'SQL']],
]

function stackCardSvg(t) {
  const W = 900
  const H = 196
  const rows = stackRows
    .map(([group, items], rowIdx) => {
      const y = 52 + rowIdx * 34
      let x = 166
      const chips = items
        .map((item) => {
          const cw = Math.round(item.length * 6.8) + 18
          const chip = `<g transform="translate(${x} ${y - 16})">
      <rect x="0" y="0" width="${cw}" height="24" rx="6" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1" />
      <text x="${cw / 2}" y="15.5" text-anchor="middle" class="mono" font-size="10.8" fill="${t.text}">${esc(item)}</text>
    </g>`
          x += cw + 8
          return chip
        })
        .join('\n    ')

      const divider =
        rowIdx < stackRows.length - 1
          ? `<line x1="24" y1="${y + 15}" x2="${W - 24}" y2="${y + 15}" stroke="${t.border}" stroke-width="1" opacity="0.65" />`
          : ''

      return `<text x="24" y="${y}" class="sans" font-size="13" font-weight="500" fill="${t.muted}">${esc(group)}</text>
    ${chips}
    ${divider}`
    })
    .join('\n  ')

  return doc(
    W,
    H,
    'Technical stack: Frontend, Backend & data, Mobile & AI, and Languages.',
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />
  <text x="24" y="28" class="mono" font-size="11" fill="${t.accent}">Technical stack</text>
  <text x="${W - 24}" y="28" text-anchor="end" class="sans" font-size="11.5" fill="${t.muted}">Tools backed by shipped projects on mfahim.dev</text>
  ${rows}`,
  )
}

for (const [mode, t] of Object.entries(themes)) {
  writeFileSync(join(out, `header-${mode}.svg`), headerSvg(t, mode))
  for (const p of projects) {
    writeFileSync(join(out, `${p.file}-${mode}.svg`), projectCardSvg(t, p))
  }
  writeFileSync(join(out, `stack-${mode}.svg`), stackCardSvg(t))
}

console.log('Generated 12 SVGs in assets/')
