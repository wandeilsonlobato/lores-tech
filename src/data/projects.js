/**
 * Portfólio.
 *
 * Os itens marcados com `concept: true` são ESTUDOS CONCEITUAIS criados para
 * demonstrar a abordagem da LORES. Não são clientes nem trabalhos contratados.
 *
 * Para cadastrar um projeto real:
 *  - concept: false
 *  - image: { src: '/projetos/nome.webp', width: 1600, height: 1000, alt: '...' }
 *    (coloque o arquivo em /public/projetos). Sem `image`, usa o `mockup`.
 *  - url: link público (opcional). Sem url, nenhum botão é exibido.
 */
export const PROJECTS = [
  {
    id: 'ulthor',
    concept: false,
    name: 'Ulthor Suplementos',
    category: 'Loja online · E-commerce',
    description: 'Loja online de suplementos com domínio próprio, pagamento por Pix e pedidos pelo WhatsApp.',
    details: [
      {
        label: 'Objetivo',
        text: 'Uma loja própria que a dona conseguisse atualizar sozinha, mantendo o fechamento do pedido pelo WhatsApp, como ela preferia.',
      },
      {
        label: 'Solução',
        text: 'Catálogo ligado a uma planilha do Google: ela muda preço ou estoque ali e o site acompanha. Carrinho com frete por região e pelos Correios, Pix com QR Code gerado na hora e pedido enviado pronto para o WhatsApp.',
      },
      {
        label: 'Resultado',
        text: 'Loja no ar em ulthorsuplementos.com.br. Produtos, preços e estoque são atualizados pela própria dona, sem depender de nós para isso.',
      },
    ],
    tech: ['HTML, CSS e JavaScript', 'Vercel', 'Google Sheets', 'API Melhor Envio'],
    image: {
      src: '/projetos/ulthor.webp',
      width: 1440,
      height: 900,
      alt: 'Página inicial da loja Ulthor Suplementos, com o título “Potência, qualidade e resultado” e um martelo dourado em 3D.',
    },
    url: 'https://ulthorsuplementos.com.br',
  },
];
