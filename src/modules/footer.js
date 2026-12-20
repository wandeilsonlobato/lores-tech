import { CONFIG, whatsappUrl } from '../config.js';

/** Rodapé: ano atual e contatos/redes vindos da configuração (nada inventado). */
export function initFooter() {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const contact = document.querySelector('[data-footer-contact]');
  const wa = whatsappUrl();
  const { email } = CONFIG.contact;
  const add = (label, href, external) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'link link--light';
    a.href = href;
    a.textContent = label;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    li.appendChild(a);
    contact.appendChild(li);
  };
  if (contact && (wa || email)) {
    contact.querySelector('[data-footer-fallback]')?.remove();
    if (wa) add('WhatsApp', wa, true);
    if (email) add(email, `mailto:${email}`, false);
  }

  const socialWrap = document.querySelector('[data-footer-social]');
  const socialList = document.querySelector('[data-footer-social-list]');
  if (socialWrap && CONFIG.social.length) {
    CONFIG.social.forEach(({ label, url }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'link link--light';
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = label;
      li.appendChild(a);
      socialList.appendChild(li);
    });
    socialWrap.hidden = false;
  }
}
