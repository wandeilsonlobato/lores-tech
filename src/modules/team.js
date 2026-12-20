import { FOUNDERS } from '../data/team.js';

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join('')
    .toUpperCase();

const LINKEDIN_ICON =
  '<svg class="founder__in" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z"/></svg>';

function photo(f) {
  if (f.photo) {
    return `<img class="founder__img" src="${esc(f.photo)}" width="800" height="1000" alt="Foto de ${esc(f.name)}" loading="lazy" decoding="async" />`;
  }
  // Sem foto: iniciais sobre o fundo da marca (decorativo; o nome já está no card).
  return `<div class="founder__mono" aria-hidden="true">
      <span class="founder__mono-l"></span>
      <span class="founder__mono-txt">${esc(initials(f.name))}</span>
    </div>`;
}

function card(f, i) {
  const role = f.role ? `<p class="founder__role">${esc(f.role)}</p>` : '';
  const bio = f.bio ? `<p class="founder__bio">${esc(f.bio)}</p>` : '';
  const facts = [f.education, f.origin].filter(Boolean);
  const link = f.linkedin
    ? `<a class="founder__link" href="${esc(f.linkedin)}" target="_blank" rel="noopener noreferrer">${LINKEDIN_ICON}<span>Ver perfil no LinkedIn</span><span class="sr-only"> de ${esc(f.name)} (abre em nova aba)</span></a>`
    : '';
  return `<li class="founder" data-reveal>
    <div class="founder__photo">${photo(f)}<span class="founder__idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span></div>
    <div class="founder__body">
      <p class="founder__kicker">Cofundador</p>
      <h4 class="founder__name">${esc(f.name)}</h4>
      ${role}
      <ul class="founder__facts">${facts.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${bio}
      ${link}
    </div>
  </li>`;
}

/** Monta os cards dos fundadores em [data-founders]. */
export function renderFounders() {
  const list = document.querySelector('[data-founders]');
  if (!list || !FOUNDERS.length) return;
  list.innerHTML = FOUNDERS.map(card).join('');
}
