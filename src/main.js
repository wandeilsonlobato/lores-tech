import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';

import { buildMark3D } from './modules/mark3d.js';
import { initHeader } from './modules/header.js';
import { renderProjects } from './modules/projects.js';
import { renderFounders } from './modules/team.js';
import { initContact } from './modules/contact.js';
import { initFooter } from './modules/footer.js';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = window.matchMedia('(max-width: 900px)').matches;

// Ao abrir um link com âncora (ex.: /#contato), salta direto, sem rolagem suave
// mirando uma posição calculada antes do layout final.
if (window.location.hash) root.style.scrollBehavior = 'auto';

// Conteúdo e comportamento — funcionam com ou sem animação.
renderProjects();
renderFounders();
initHeader();
initContact();
initFooter();

// Símbolos 3D (menos camadas no celular).
const marks = [...document.querySelectorAll('[data-mark3d]')].map((el) =>
  buildMark3D(el, { layers: small ? 6 : Number(el.dataset.layers) || 10, step: small ? 2.4 : 1.5 })
);
const heroMark = marks[0];
const ctaMark = marks[1];

if (reduceMotion) {
  // Experiência estática: tudo visível, sem rolagem animada nem SMIL.
  root.classList.add('no-motion', 'is-ready');
  root.style.scrollBehavior = '';
  document.querySelectorAll('svg').forEach((svg) => svg.pauseAnimations?.());
} else {
  root.classList.add('has-motion');
  // GSAP só é baixado quando há animação (code splitting).
  import('./modules/motion.js')
    .then(({ initMotion }) => {
      initMotion({ heroMark, ctaMark });
    })
    .catch((err) => console.error('[LORES] Animações indisponíveis:', err))
    .finally(() => root.classList.add('is-ready'));
}
