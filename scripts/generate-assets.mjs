// Generates the README's SVG assets in light and dark variants.
// Zero dependencies: run with `node scripts/generate-assets.mjs` from the repo root.
// Edit the content below, re-run, and commit the regenerated files in assets/.

import { writeFileSync, mkdirSync } from 'node:fs';

const THEMES = {
  light: {
    bg: '#ffffff', card: '#f8f9fa', border: '#e4e7eb', text: '#24272c',
    muted: '#5f6b7a', accent: '#cb2d3e', accentSoft: 'rgba(203,45,62,0.08)', line: '#d5dae0',
  },
  dark: {
    bg: '#0d1117', card: '#161b22', border: '#30363d', text: '#e6edf3',
    muted: '#9ba7b4', accent: '#f0566a', accentSoft: 'rgba(240,86,106,0.12)', line: '#3a424c',
  },
};

const SANS = "Poppins, 'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', SFMono-Regular, Consolas, 'Liberation Mono', monospace";
const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = (w, h, title, body, t) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t">
<title id="t">${esc(title)}</title>
<style>
  .sans { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .serif { font-family: ${SERIF}; font-style: italic; }
  .flow { stroke-dasharray: 6 8; animation: flow 1.6s linear infinite; }
  .pulse { animation: pulse 2.4s ease-in-out infinite; }
  @keyframes flow { to { stroke-dashoffset: -28; } }
  @keyframes pulse { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .flow, .pulse { animation: none; }
  }
</style>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="18" fill="${t.bg}" stroke="${t.border}"/>
${body}
</svg>
`;

// ---------- Hero ----------
function hero(t) {
  const node = (x, y, w, label, accent = false) => `
  <rect x="${x}" y="${y}" width="${w}" height="38" rx="9" fill="${accent ? t.accentSoft : t.card}" stroke="${accent ? t.accent : t.border}"/>
  <text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" class="mono" font-size="13" fill="${accent ? t.accent : t.muted}">${esc(label)}</text>`;
  const link = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${t.accent}" stroke-width="1.6" fill="none" class="flow" opacity="0.75"/>`;

  const body = `
  <clipPath id="card"><rect x="0.5" y="0.5" width="1199" height="419" rx="18"/></clipPath>
  <rect x="0" y="0" width="6" height="420" fill="${t.accent}" clip-path="url(#card)"/>
  <g>
    <circle cx="72" cy="78" r="5" fill="${t.accent}" class="pulse"/>
    <text x="88" y="83" class="mono" font-size="15" fill="${t.muted}">Chennai, India · 10+ years · AWS &amp; GCP certified</text>
    <text x="64" y="172" class="sans" font-size="78" font-weight="700" fill="${t.text}" letter-spacing="-1">Prabu A<tspan fill="${t.accent}">.</tspan></text>
    <text x="66" y="222" class="sans" font-size="30" font-weight="500" fill="${t.text}">Lead Software Engineer</text>
    <text x="66" y="262" class="sans" font-size="19" fill="${t.muted}">10+ years of engineering experience</text>
    <text x="66" y="310" class="mono" font-size="16" fill="${t.text}">Java Full Stack <tspan fill="${t.accent}">/</tspan> Distributed Systems <tspan fill="${t.accent}">/</tspan> Cloud <tspan fill="${t.accent}">/</tspan> Generative AI</text>
    <line x1="66" y1="342" x2="1134" y2="342" stroke="${t.border}"/>
    <text x="66" y="382" class="serif" font-size="21" fill="${t.muted}">Building scalable distributed systems, cloud-native applications and AI-powered engineering workflows.</text>
  </g>
  <g aria-hidden="true">
    ${link(950, 98, 950, 128)}
    ${link(950, 98, 832, 128)}
    ${link(950, 98, 1068, 128)}
    ${link(832, 166, 900, 196)}
    ${link(950, 166, 950, 196)}
    ${link(1068, 166, 1000, 196)}
    ${link(900, 234, 852, 264)}
    ${link(1000, 234, 1048, 264)}
    ${node(890, 60, 120, 'api gateway')}
    ${node(780, 128, 104, 'service')}
    ${node(898, 128, 104, 'service')}
    ${node(1016, 128, 104, 'service')}
    ${node(830, 196, 240, 'event stream', true)}
    ${node(790, 264, 124, 'data store')}
    ${node(986, 264, 124, 'ai agent', true)}
  </g>`;
  return svg(1200, 420, 'Prabu A, Lead Software Engineer. 10+ years of engineering experience. Java Full Stack, Distributed Systems, Cloud, Generative AI.', body, t);
}

// ---------- Engineering highlights ----------
const HIGHLIGHTS = [
  ['10+', 'Years of software engineering'],
  ['~2 ms', 'Service processing latency'],
  ['6+', 'Java 21 microservices · healthcare'],
  ['8+', 'Spring Boot microservices · payments'],
  ['10+', 'External system integrations'],
  ['Millions', 'Transactions processed per month'],
  ['100K+', 'Kafka events a day, zero message loss'],
  ['99.9%', 'Availability through downstream outages'],
  ['4', 'Engineers led on a payments platform'],
  ['2 wk → 2 d', 'Release cycle, cut with CI/CD'],
];

function highlights(t) {
  const W = 800, cw = 376, ch = 96, gap = 16, pad = 16;
  const rows = Math.ceil(HIGHLIGHTS.length / 2);
  const H = pad * 2 + rows * ch + (rows - 1) * gap;
  const cards = HIGHLIGHTS.map(([v, l], i) => {
    const x = pad + (i % 2) * (cw + gap), y = pad + Math.floor(i / 2) * (ch + gap);
    return `
  <g>
    <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${t.card}" stroke="${t.border}"/>
    <rect x="${x}" y="${y + 22}" width="4" height="${ch - 44}" rx="2" fill="${t.accent}"/>
    <text x="${x + 24}" y="${y + 46}" class="sans" font-size="32" font-weight="700" fill="${t.accent}">${esc(v)}</text>
    <text x="${x + 24}" y="${y + 76}" class="sans" font-size="17" fill="${t.text}">${esc(l)}</text>
  </g>`;
  }).join('');
  const title = 'Engineering highlights: ' + HIGHLIGHTS.map(([v, l]) => `${v} ${l}`).join('; ');
  return svg(W, H, title, cards, t);
}

// ---------- AI workflow ----------
const STEPS = [
  ['01', 'Business Requirements', 'Requirement analysis'],
  ['02', 'Claude', 'Claude API'],
  ['03', 'Story Generation', 'Stories + acceptance criteria'],
  ['04', 'Human Review', 'Approve or refine'],
  ['05', 'Jira MCP', 'MCP-based Jira integration'],
  ['06', 'Stories & Tasks', 'User stories + developer tasks'],
];

function aiWorkflow(t) {
  const W = 800, bw = 224, bh = 88, pad = 24, gx = (W - pad * 2 - bw * 3) / 2, rowGap = 56;
  const H = pad * 2 + bh * 2 + rowGap;
  const pos = (i) => {
    const row = i < 3 ? 0 : 1;
    const col = row === 0 ? i : 5 - i; // snake: second row runs right to left
    return [pad + col * (bw + gx), pad + row * (bh + rowGap)];
  };
  const arrowHead = `<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${t.accent}"/></marker>`;
  let links = '';
  for (let i = 0; i < 5; i++) {
    const [x1, y1] = pos(i), [x2, y2] = pos(i + 1);
    let d;
    if (y1 === y2 && x2 > x1) d = `M${x1 + bw + 4} ${y1 + bh / 2} L${x2 - 6} ${y2 + bh / 2}`;
    else if (y1 === y2) d = `M${x1 - 4} ${y1 + bh / 2} L${x2 + bw + 6} ${y2 + bh / 2}`;
    else d = `M${x1 + bw / 2} ${y1 + bh + 4} L${x2 + bw / 2} ${y2 - 6}`;
    links += `<path d="${d}" stroke="${t.accent}" stroke-width="1.8" fill="none" class="flow" marker-end="url(#ah)"/>`;
  }
  const boxes = STEPS.map(([n, name, sub], i) => {
    const [x, y] = pos(i);
    const hl = i === 3;
    return `
  <g>
    <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${hl ? t.accentSoft : t.card}" stroke="${hl ? t.accent : t.border}"/>
    <text x="${x + 18}" y="${y + 28}" class="mono" font-size="12" fill="${t.accent}">${n}</text>
    <text x="${x + 18}" y="${y + 52}" class="sans" font-size="18" font-weight="600" fill="${t.text}">${esc(name)}</text>
    <text x="${x + 18}" y="${y + 73}" class="sans" font-size="13.5" fill="${t.muted}">${esc(sub)}</text>
  </g>`;
  }).join('');
  const title = 'AI-powered Jira story automation workflow: ' + STEPS.map((s) => s[1]).join(' → ');
  return svg(W, H, title, `<defs>${arrowHead}</defs>${links}${boxes}`, t);
}

// ---------- Certifications ----------
const CERTS = [
  ['AMAZON WEB SERVICES', 'Solutions Architect', 'AWS Certified · Associate'],
  ['GOOGLE CLOUD', 'Professional Cloud Developer', 'Google Cloud Certified'],
  ['ANTHROPIC', 'Claude Certified Developer', 'Foundations'],
  ['ORACLE', 'Oracle Certified Associate', 'Java SE 8 Programmer'],
];

function certifications(t) {
  const W = 800, cw = 376, ch = 112, gap = 16, pad = 16;
  const H = pad * 2 + ch * 2 + gap;
  const cards = CERTS.map(([issuer, name, sub], i) => {
    const x = pad + (i % 2) * (cw + gap), y = pad + Math.floor(i / 2) * (ch + gap);
    const cx = x + cw - 40, cy = y + 40;
    return `
  <g>
    <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="12" fill="${t.card}" stroke="${t.border}"/>
    <text x="${x + 22}" y="${y + 34}" class="mono" font-size="12.5" letter-spacing="1" fill="${t.accent}">${esc(issuer)}</text>
    <text x="${x + 22}" y="${y + 66}" class="sans" font-size="20" font-weight="600" fill="${t.text}">${esc(name)}</text>
    <text x="${x + 22}" y="${y + 90}" class="sans" font-size="15" fill="${t.muted}">${esc(sub)}</text>
    <circle cx="${cx}" cy="${cy}" r="15" fill="${t.accentSoft}" stroke="${t.accent}"/>
    <path d="M${cx - 6} ${cy} l4 4 l8 -8" stroke="${t.accent}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
  }).join('');
  const title = 'Certifications: AWS Certified Solutions Architect – Associate; Google Cloud Professional Cloud Developer; Claude Certified Developer – Foundations (Anthropic); Oracle Certified Associate, Java SE 8 Programmer';
  return svg(W, H, title, cards, t);
}

mkdirSync('assets', { recursive: true });
for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(`assets/hero-${name}.svg`, hero(t));
  writeFileSync(`assets/highlights-${name}.svg`, highlights(t));
  writeFileSync(`assets/ai-workflow-${name}.svg`, aiWorkflow(t));
  writeFileSync(`assets/certifications-${name}.svg`, certifications(t));
}
console.log('assets written');
