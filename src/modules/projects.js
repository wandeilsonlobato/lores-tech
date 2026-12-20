import { PROJECTS } from '../data/projects.js';
import { MOCKUPS } from './mockups.js';

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function media(p, i) {
  const n = String(i + 1).padStart(2, '0');
  const flag = p.concept
    ? '<span class="project__flag">Projeto conceitual</span>'
    : '<span class="project__flag project__flag--live">No ar</span>';
  let inner;
  if (p.image?.src) {
    inner = `<div class="project__frame"><img class="project__mock" src="${esc(p.image.src)}" width="${p.image.width}" height="${p.image.height}" alt="${esc(p.image.alt || p.name)}" loading="lazy" decoding="async" /></div>`;
  } else {
    const draw = MOCKUPS[p.mockup] || MOCKUPS.dashboard;
    inner = `<div class="project__frame"><svg class="project__mock" viewBox="0 0 640 420" role="img" aria-label="Ilustração da interface do estudo ${esc(p.name)}">${draw()}</svg></div>`;
  }
  return `<div class="project__media project__media--${(i % 3) + 1}">${flag}<span class="project__idx" aria-hidden="true">${n}</span>${inner}</div>`;
}

function info(p) {
  const tech = p.tech?.length
    ? `<ul class="project__tech" aria-label="Tecnologias">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`
    : '';
  const details = p.details?.length
    ? `<dl class="project__details">${p.details
        .map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.text)}</dd></div>`)
        .join('')}</dl>`
    : '';
  let link = '';
  if (p.url) {
    link = `<a class="btn btn--ghost btn--small" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
      <span class="btn__label">Ver projeto<span class="sr-only"> ${esc(p.name)} (abre em nova aba)</span></span>
      <svg class="btn__icon" aria-hidden="true"><use href="#arrow" /></svg></a>`;
  } else if (p.concept) {
    link = '<p class="project__link-note">Estudo conceitual, sem versão publicada.</p>';
  }
  return `<div class="project__info">
    <p class="project__cat">${esc(p.category)}</p>
    <h3 class="project__name">${esc(p.name)}</h3>
    <p class="project__desc">${esc(p.description)}</p>
    ${details}${tech}${link}
  </div>`;
}

export function renderProjects() {
  const list = document.querySelector('[data-projects]');
  if (!list) return;
  list.innerHTML = PROJECTS.map(
    (p, i) => `<article class="project" aria-labelledby="proj-${esc(p.id)}">${media(p, i)}${info(p).replace(
      '<h3 class="project__name">',
      `<h3 class="project__name" id="proj-${esc(p.id)}">`
    )}</article>`
  ).join('');
}
