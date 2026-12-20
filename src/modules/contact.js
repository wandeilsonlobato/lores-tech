import { CONFIG, whatsappUrl } from '../config.js';

/**
 * Contato direto. Com número configurado, todos os botões marcados com
 * [data-whatsapp] abrem o WhatsApp com a mensagem pronta. Sem número,
 * continuam levando à seção de contato, que avisa que os canais estão
 * sendo configurados. Nenhum botão aponta para um lugar que não existe.
 */
export function initContact() {
  const wa = whatsappUrl();
  const email = CONFIG.contact.email.trim();

  if (wa) {
    document.querySelectorAll('[data-whatsapp]').forEach((link) => {
      link.href = wa;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (!link.querySelector('.sr-only')) {
        const note = document.createElement('span');
        note.className = 'sr-only';
        note.textContent = ' (abre o WhatsApp em nova aba)';
        (link.querySelector('.btn__label') || link).appendChild(note);
      }
    });
  }

  const emailBtn = document.querySelector('[data-email]');
  if (emailBtn && email) emailBtn.href = `mailto:${email}`;

  // Painel: mostra só os canais que existem.
  document.querySelectorAll('[data-channel]').forEach((btn) => {
    const has = btn.hasAttribute('data-whatsapp') ? !!wa : !!email;
    btn.hidden = !has;
  });
  const pending = document.querySelector('[data-channels-pending]');
  if (pending) pending.hidden = !!(wa || email);
}
