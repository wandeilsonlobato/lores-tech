import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { EXPLODED } from './mark3d.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* ------------------------------------------------------------------ */
/* HERO                                                                */
/* ------------------------------------------------------------------ */
function hero(mark, { desktop, finePointer }) {
  const { pieces, inners } = mark;
  gsap.set(inners[2], { z: 22 });

  // Entrada: título sobe por máscara, peças do símbolo se encontram.
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__title .line__in', { yPercent: 112, duration: 1.4, stagger: 0.1 }, 0.15);
  pieces.forEach((p, i) => tl.from(p, { ...EXPLODED[i], opacity: 0, duration: 2, ease: 'expo.out' }, 0.05 + i * 0.1));
  tl.from('.stage__floor, .stage__ring, .shard, .stage__glow', { autoAlpha: 0, duration: 1.6, stagger: 0.06, ease: 'power2.out' }, 0.2);
  tl.from('[data-hero-in]', { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.7);

  const rig = $('[data-stage-rig]');
  gsap.to(rig, { y: -12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // Profundidade dos fragmentos
  const shards = $$('.shard');
  shards.forEach((s) => gsap.set(s, { z: parseFloat(s.dataset.depth) * 140 }));

  // Cursor: o palco inclina, os fragmentos se deslocam conforme a profundidade.
  let onMove;
  if (desktop && finePointer) {
    const rx = gsap.quickTo(rig, 'rotationX', { duration: 1.4, ease: 'power3' });
    const ry = gsap.quickTo(rig, 'rotationY', { duration: 1.4, ease: 'power3' });
    const sx = shards.map((s) => gsap.quickTo(s, 'x', { duration: 1.6, ease: 'power3' }));
    const sy = shards.map((s) => gsap.quickTo(s, 'y', { duration: 1.6, ease: 'power3' }));
    onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      ry(nx * 16);
      rx(-ny * 10);
      shards.forEach((s, i) => {
        const d = parseFloat(s.dataset.depth);
        sx[i](nx * 46 * d);
        sy[i](ny * 34 * d);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
  }

  // Rolagem: o símbolo se desmonta suavemente enquanto o hero sai.
  gsap
    .timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } })
    .to(inners[0], { x: -70, y: -40, z: 130, rotationZ: -10, ease: 'none' }, 0)
    .to(inners[1], { x: 36, y: 80, z: -70, rotationX: -24, ease: 'none' }, 0)
    .to(inners[2], { x: 120, y: -80, z: 220, rotationZ: 26, ease: 'none' }, 0)
    .to('.hero__title', { yPercent: desktop ? -22 : -8, ease: 'none' }, 0)
    .to('[data-hero-stage]', { yPercent: desktop ? 18 : 6, ease: 'none' }, 0);

  return () => onMove && window.removeEventListener('pointermove', onMove);
}

/* ------------------------------------------------------------------ */
/* TÍTULOS E REVELAÇÕES                                                */
/* ------------------------------------------------------------------ */
function titles() {
  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }),
    });
  });

  const reveals = $$('[data-reveal]');
  gsap.set(reveals, { y: 32, autoAlpha: 0 });
  // IntersectionObserver é confiável mesmo em saltos de rolagem (links âncora).
  // Elementos que entram juntos no mesmo quadro são revelados em cascata.
  let queue = [];
  let flush = 0;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        queue.push(entry.target);
      });
      if (queue.length && !flush) {
        flush = requestAnimationFrame(() => {
          gsap.to(queue, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true });
          queue = [];
          flush = 0;
        });
      }
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ------------------------------------------------------------------ */
/* MANIFESTO                                                           */
/* ------------------------------------------------------------------ */
function manifesto() {
  gsap.fromTo(
    '[data-manifesto-panel]',
    { clipPath: 'inset(7% 2.5% 0% 2.5% round 24px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 0px)',
      ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'top top', scrub: true },
    }
  );

  const title = $('[data-words]');
  const split = SplitText.create(title, { type: 'words' });
  gsap.fromTo(
    split.words,
    { opacity: 0.14 },
    {
      opacity: 1,
      stagger: 0.12,
      ease: 'none',
      scrollTrigger: { trigger: title, start: 'top 78%', end: 'bottom 42%', scrub: true },
    }
  );

  const outline = $('[data-manifesto-outline]');
  const parts = $$('svg', outline);
  gsap
    .timeline({ scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1 } })
    .fromTo(outline, { rotationY: -38, rotationX: 22 }, { rotationY: 28, rotationX: -8, ease: 'none' }, 0)
    .fromTo(parts[0], { z: 0 }, { z: -90, x: -30, ease: 'none' }, 0)
    .fromTo(parts[1], { z: 0 }, { z: 40, y: 30, ease: 'none' }, 0)
    .fromTo(parts[2], { z: 0 }, { z: 180, x: 40, y: -40, ease: 'none' }, 0);
}

/* ------------------------------------------------------------------ */
/* SERVIÇOS — palco 3D fixo (desktop)                                   */
/* ------------------------------------------------------------------ */
function servicesStage() {
  const rig = $('[data-svc-rig]');
  const items = $$('[data-svc]');
  const index = $('[data-svc-index]');
  const caption = $('[data-svc-caption]');
  if (!rig || !items.length) return;

  const clones = items.map((li) => {
    const wrap = document.createElement('div');
    wrap.className = 'svc-stage__item';
    wrap.appendChild($('.viz', li).cloneNode(true));
    rig.appendChild(wrap);
    return wrap;
  });
  gsap.set(clones.slice(1), { autoAlpha: 0 });
  let active = 0;
  items[0].classList.add('is-active');

  const setActive = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    gsap.to(clones[active], { autoAlpha: 0, z: -240, x: -70 * dir, rotationY: -18 * dir, duration: 0.7, ease: 'power3.inOut', overwrite: true });
    gsap.fromTo(
      clones[i],
      { autoAlpha: 0, z: 240, x: 70 * dir, rotationY: 18 * dir, '--viz-gap': '0px' },
      { autoAlpha: 1, z: 0, x: 0, rotationY: 0, '--viz-gap': '52px', duration: 1.1, ease: 'expo.out', overwrite: true }
    );
    items[active].classList.remove('is-active');
    items[i].classList.add('is-active');
    index.textContent = String(i + 1).padStart(2, '0');
    caption.textContent = $('.svc__title', items[i]).textContent;
    active = i;
  };

  items.forEach((li, i) =>
    ScrollTrigger.create({
      trigger: li,
      start: 'top 58%',
      end: 'bottom 58%',
      onToggle: (self) => self.isActive && setActive(i),
    })
  );

  gsap.fromTo(
    rig,
    { '--rx': '22deg', '--ry': '-32deg' },
    {
      '--rx': '8deg',
      '--ry': '-12deg',
      ease: 'none',
      scrollTrigger: { trigger: '.services__layout', start: 'top bottom', end: 'bottom top', scrub: true },
    }
  );

  return () => {
    clones.forEach((c) => c.remove());
    items.forEach((li) => li.classList.remove('is-active'));
  };
}

/* ------------------------------------------------------------------ */
/* PROCESSO — linha de progresso e forma que se transforma              */
/* ------------------------------------------------------------------ */
const SHAPES = [
  'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)', // descoberta: hexágono
  'polygon(50% 0%, 100% 50%, 100% 50%, 50% 100%, 0% 50%, 0% 50%)', // estratégia: losango
  'polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)', // design: quadro
  'polygon(28% 0%, 100% 0%, 100% 0%, 72% 100%, 0% 100%, 0% 100%)', // desenvolvimento: paralelogramo
  'polygon(0% 0%, 32% 0%, 32% 68%, 100% 68%, 100% 100%, 0% 100%)', // entrega: o "L" da LORES
];

const ROT = [[20, -26], [14, 24], [22, -18], [10, 28], [18, -22]];

function process({ desktop }) {
  const steps = $$('[data-step]');
  gsap.fromTo(
    '[data-steps-fill]',
    { scaleY: 0 },
    { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 62%', end: 'bottom 62%', scrub: true } }
  );

  const faces = $$('.pshape__face');
  const rig = $('[data-pshape-rig]');
  const num = $('[data-pshape-num]');
  const name = $('[data-pshape-name]');
  let current = -1;

  const setStep = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      s.classList.toggle('is-done', k < i);
    });
    if (!desktop) return;
    gsap.to(faces, { clipPath: SHAPES[i], duration: 1.1, ease: 'expo.inOut', stagger: 0.07, overwrite: true });
    gsap.to(rig, { '--prx': `${ROT[i][0]}deg`, '--pry': `${ROT[i][1]}deg`, duration: 1.4, ease: 'expo.out', overwrite: true });
    gsap.fromTo(num, { yPercent: 30, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', overwrite: true });
    num.textContent = String(i + 1).padStart(2, '0');
    name.textContent = $('.step__title', steps[i]).textContent;
  };

  steps.forEach((s, i) =>
    ScrollTrigger.create({
      trigger: s,
      start: 'top 62%',
      end: 'bottom 62%',
      onToggle: (self) => self.isActive && setStep(i),
    })
  );
  // Ao voltar para cima do processo, reinicia; ao passar, mantém tudo concluído.
  ScrollTrigger.create({
    trigger: '[data-steps]',
    start: 'top 62%',
    end: 'bottom 62%',
    onLeaveBack: () => {
      current = -1;
      steps.forEach((s) => s.classList.remove('is-active', 'is-done'));
    },
    onLeave: () => setStep(steps.length - 1),
  });
}

/* ------------------------------------------------------------------ */
/* PROJETOS — entram com profundidade e máscara                         */
/* ------------------------------------------------------------------ */
function projects({ desktop }) {
  $$('.project').forEach((project) => {
    const mediaEl = $('.project__media', project);
    const mock = $('.project__frame, img', mediaEl);
    gsap
      .timeline({ scrollTrigger: { trigger: project, start: 'top bottom', end: 'top 35%', scrub: 0.6 } })
      .fromTo(
        mediaEl,
        {
          transformPerspective: 1400,
          transformOrigin: '50% 100%',
          rotationX: desktop ? 18 : 8,
          z: desktop ? -260 : -80,
          clipPath: 'inset(16% 10% 16% 10%)',
        },
        { rotationX: 0, z: 0, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
        0
      )
      .fromTo(mock, { yPercent: 22 }, { yPercent: 0, ease: 'none' }, 0);

    gsap.from($$('.project__info > *', project), {
      y: 28,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.07,
      ease: 'expo.out',
      scrollTrigger: { trigger: project, start: 'top 62%', once: true },
    });
  });
}

/* ------------------------------------------------------------------ */
/* CTA — o símbolo se monta no fim da página                            */
/* ------------------------------------------------------------------ */
function cta(mark) {
  const { pieces, inners } = mark;
  gsap.set(inners[2], { z: 22 });
  const tl = gsap.timeline({
    scrollTrigger: { trigger: '.contact', start: 'top 85%', end: 'top 15%', scrub: 0.8 },
  });
  pieces.forEach((p, i) => tl.fromTo(p, { ...EXPLODED[i], opacity: 0 }, { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, rotationZ: 0, opacity: 1, ease: 'power2.out' }, i * 0.08));
  gsap.to('.m3d--cta', { '--cry': '-6deg', duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
}

/* ------------------------------------------------------------------ */
export function initMotion({ heroMark, ctaMark }) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: '(min-width: 901px)',
      mobile: '(max-width: 900px)',
      finePointer: '(hover: hover) and (pointer: fine)',
    },
    (ctx) => {
      const { desktop, finePointer } = ctx.conditions;
      const cleanups = [];
      cleanups.push(hero(heroMark, { desktop, finePointer }));
      cleanups.push(titles());
      manifesto();
      if (desktop) cleanups.push(servicesStage());
      process({ desktop });
      projects({ desktop });
      if (ctaMark) cta(ctaMark);
      return () => cleanups.forEach((fn) => fn && fn());
    }
  );

  // Recalcula posições quando as fontes terminarem de carregar.
  // Depois disso, respeita o link com âncora (ex.: /#contato), que o recálculo desfaria.
  const goToHash = () => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  goToHash();
  (document.fonts?.ready || Promise.resolve()).then(() => {
    ScrollTrigger.refresh();
    goToHash();
    requestAnimationFrame(() => (document.documentElement.style.scrollBehavior = ''));
  });
}
