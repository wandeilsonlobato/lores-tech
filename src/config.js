/**
 * Configuração editável do site LORES.
 *
 * Nada aqui é inventado: tudo que estiver vazio simplesmente não aparece
 * no site. Preencha quando os dados reais existirem.
 */
export const CONFIG = {
  /** URL pública definitiva (usada em metadados). Ex.: 'https://lores.com.br' */
  siteUrl: 'https://lorestech.com.br',

  contact: {
    /**
     * WhatsApp só com números: DDI + DDD + número. Ex.: '5598999999999'
     * Preenchido, todos os botões de contato do site abrem o WhatsApp.
     */
    whatsapp: '5598981223273',

    /** Mensagem que já aparece escrita quando a conversa abre. */
    whatsappMessage: 'Olá, LORES! Quero conversar sobre um projeto.',

    /** E-mail público (opcional). Ex.: 'contato@lores.com.br' */
    email: 'lorestech.contato@gmail.com',
  },

  /** Redes sociais. Ex.: [{ label: 'Instagram', url: 'https://instagram.com/...' }] */
  social: [],
};

/** Link do WhatsApp com a mensagem pronta, ou '' se não houver número. */
export function whatsappUrl() {
  const number = CONFIG.contact.whatsapp.replace(/\D/g, '');
  if (!number) return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(CONFIG.contact.whatsappMessage)}`;
}
