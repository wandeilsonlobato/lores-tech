/**
 * Mockups vetoriais dos estudos conceituais (leves, nítidos em qualquer tela).
 * Cada função devolve o conteúdo interno de um <svg viewBox="0 0 640 420">.
 */
const chrome = (title) => `
  <rect width="640" height="420" rx="8" fill="#fff"/>
  <rect width="640" height="34" rx="8" fill="#F5F7F9"/>
  <rect y="26" width="640" height="8" fill="#F5F7F9"/>
  <circle cx="20" cy="17" r="5" fill="#B6D3E5"/><circle cx="36" cy="17" r="5" fill="#B6D3E5"/><circle cx="52" cy="17" r="5" fill="#B6D3E5"/>
  <rect x="220" y="9" width="200" height="16" rx="8" fill="#fff"/>
  <text x="320" y="21" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#527FA8">${title}</text>`;

function dashboard() {
  const bars = [62, 88, 74, 120, 96, 140, 112, 158, 130, 176, 150, 190]
    .map((h, i) => `<rect x="${206 + i * 30}" y="${372 - h}" width="16" height="${h}" rx="2" fill="${i === 11 ? '#173B65' : i % 3 === 0 ? '#527FA8' : '#B6D3E5'}"/>`)
    .join('');
  const rows = [0, 1, 2, 3]
    .map((i) => `
      <rect x="560" y="${206 + i * 40}" width="60" height="30" rx="4" fill="${i === 0 ? '#173B65' : '#F5F7F9'}"/>
      <rect x="568" y="${214 + i * 40}" width="26" height="5" rx="2" fill="${i === 0 ? '#B6D3E5' : '#527FA8'}"/>
      <rect x="568" y="${224 + i * 40}" width="40" height="4" rx="2" fill="${i === 0 ? '#fff' : '#B6D3E5'}"/>`)
    .join('');
  return `${chrome('atlas — painel')}
    <rect x="0" y="34" width="168" height="386" fill="#173B65"/>
    <rect x="22" y="58" width="72" height="10" rx="2" fill="#fff"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="22" y="${i === 1 ? 122 : 100 + i * 30}" width="${i === 1 ? 124 : 90 - i * 6}" height="${i === 1 ? 22 : 6}" rx="${i === 1 ? 3 : 2}" fill="${i === 1 ? '#527FA8' : '#B6D3E5'}" opacity="${i === 1 ? 1 : 0.55}"/>`).join('')}
    <rect x="190" y="56" width="140" height="10" rx="2" fill="#1B2433"/>
    <rect x="190" y="72" width="90" height="6" rx="2" fill="#B6D3E5"/>
    ${[0, 1, 2].map((i) => `
      <rect x="${190 + i * 146}" y="96" width="134" height="84" rx="6" fill="${i === 2 ? '#173B65' : '#F5F7F9'}"/>
      <rect x="${204 + i * 146}" y="112" width="54" height="6" rx="2" fill="${i === 2 ? '#B6D3E5' : '#527FA8'}"/>
      <rect x="${204 + i * 146}" y="130" width="${80 - i * 10}" height="18" rx="3" fill="${i === 2 ? '#fff' : '#173B65'}"/>
      <polyline points="${204 + i * 146},166 ${224 + i * 146},160 ${244 + i * 146},164 ${264 + i * 146},154 ${284 + i * 146},158 ${308 + i * 146},148" fill="none" stroke="${i === 2 ? '#B6D3E5' : '#527FA8'}" stroke-width="2"/>`).join('')}
    <rect x="190" y="196" width="358" height="190" rx="6" fill="#F5F7F9"/>
    ${bars}
    <polyline points="214,300 244,284 274,292 304,256 334,268 364,232 394,246 424,210 454,224 484,192 514,204 544,178" fill="none" stroke="#173B65" stroke-width="2"/>
    ${rows}`;
}

function booking() {
  const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX'];
  const head = days
    .map((d, i) => `<text x="${222 + i * 82}" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="${i === 2 ? '#173B65' : '#527FA8'}">${d}</text>`)
    .join('');
  const slots = [
    [0, 0, 2, '#173B65'], [0, 3, 1, '#B6D3E5'], [1, 1, 2, '#527FA8'], [2, 0, 1, '#B6D3E5'],
    [2, 2, 3, '#173B65'], [3, 1, 1, '#B6D3E5'], [3, 4, 1, '#527FA8'], [4, 0, 2, '#527FA8'], [4, 3, 2, '#B6D3E5'],
  ]
    .map(([c, r, h, fill]) => `
      <rect x="${186 + c * 82}" y="${132 + r * 48}" width="72" height="${h * 48 - 8}" rx="5" fill="${fill}"/>
      <rect x="${194 + c * 82}" y="${142 + r * 48}" width="40" height="5" rx="2" fill="${fill === '#B6D3E5' ? '#173B65' : '#fff'}"/>
      <rect x="${194 + c * 82}" y="${152 + r * 48}" width="28" height="4" rx="2" fill="${fill === '#B6D3E5' ? '#527FA8' : '#B6D3E5'}"/>`)
    .join('');
  const grid = [0, 1, 2, 3, 4, 5].map((r) => `<line x1="182" y1="${128 + r * 48}" x2="620" y2="${128 + r * 48}" stroke="#E6EEF4"/>`).join('');
  return `${chrome('pauta — agenda')}
    <rect x="20" y="54" width="144" height="346" rx="6" fill="#F5F7F9"/>
    <rect x="34" y="70" width="80" height="10" rx="2" fill="#173B65"/>
    ${Array.from({ length: 28 }, (_, i) => `<rect x="${34 + (i % 7) * 17}" y="${96 + Math.floor(i / 7) * 17}" width="12" height="12" rx="2" fill="${i === 16 ? '#173B65' : i % 5 === 0 ? '#B6D3E5' : '#fff'}"/>`).join('')}
    <rect x="34" y="186" width="116" height="34" rx="17" fill="#173B65"/>
    <rect x="58" y="200" width="68" height="6" rx="2" fill="#fff"/>
    <rect x="34" y="240" width="116" height="62" rx="6" fill="#fff"/>
    <circle cx="52" cy="262" r="8" fill="#527FA8"/><rect x="66" y="258" width="64" height="5" rx="2" fill="#173B65"/><rect x="66" y="268" width="44" height="4" rx="2" fill="#B6D3E5"/>
    <rect x="46" y="284" width="92" height="6" rx="3" fill="#B6D3E5"/>
    <rect x="186" y="58" width="150" height="12" rx="2" fill="#1B2433"/>
    <rect x="186" y="78" width="96" height="6" rx="2" fill="#B6D3E5"/>
    <rect x="540" y="56" width="80" height="28" rx="14" fill="#F5F7F9" stroke="#B6D3E5"/>
    ${head}${grid}${slots}`;
}

function editorial() {
  return `${chrome('norte — institucional')}
    <rect x="0" y="34" width="640" height="386" fill="#F5F7F9"/>
    <rect x="34" y="56" width="54" height="10" rx="2" fill="#1B2433"/>
    <rect x="430" y="59" width="34" height="4" rx="2" fill="#527FA8"/><rect x="476" y="59" width="34" height="4" rx="2" fill="#527FA8"/><rect x="522" y="59" width="34" height="4" rx="2" fill="#527FA8"/>
    <rect x="568" y="52" width="40" height="18" rx="2" fill="#173B65"/>
    <text x="34" y="150" font-family="Space Grotesk, sans-serif" font-size="58" font-weight="500" letter-spacing="-2.5" fill="#173B65">Rumo</text>
    <text x="96" y="206" font-family="Space Grotesk, sans-serif" font-size="58" font-weight="500" letter-spacing="-2.5" fill="#173B65">claro.</text>
    <rect x="34" y="236" width="190" height="6" rx="2" fill="#527FA8"/>
    <rect x="34" y="250" width="150" height="6" rx="2" fill="#B6D3E5"/>
    <rect x="34" y="276" width="96" height="28" rx="2" fill="#173B65"/>
    <rect x="360" y="96" width="248" height="210" fill="#173B65"/>
    <path d="M360 306 L470 170 L540 250 L608 190 L608 306 Z" fill="#527FA8"/>
    <circle cx="560" cy="140" r="22" fill="#B6D3E5"/>
    <line x1="34" y1="336" x2="608" y2="336" stroke="#B6D3E5"/>
    ${[0, 1, 2].map((i) => `
      <text x="${34 + i * 196}" y="362" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#527FA8">0${i + 1}</text>
      <rect x="${60 + i * 196}" y="354" width="110" height="8" rx="2" fill="#1B2433"/>
      <rect x="${60 + i * 196}" y="370" width="140" height="5" rx="2" fill="#B6D3E5"/>
      <rect x="${60 + i * 196}" y="381" width="120" height="5" rx="2" fill="#B6D3E5"/>`).join('')}`;
}

export const MOCKUPS = { dashboard, booking, editorial };
