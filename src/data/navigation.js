export const mainLinks = [
  { text: 'Home', to: '/' },
  { text: 'Produtos', to: '/products', alias: '/produtos' },
  { text: 'Categorias', to: '/categorias' },
  { text: 'Meus Pedidos', to: '/meus-pedidos' },
];

export const footerColumns = [
  {
    title: 'Informação',
    informations: [
      { text: 'Sobre Drip Store', link: '/about' },
      { text: 'Segurança', link: '/seguranca' },
      { text: 'Wishlist', link: '/wishlist' },
      { text: 'Blog', link: '/blog' },
      { text: 'Trabalhe conosco', link: '/trabalhe-conosco' },
      { text: 'Meus Pedidos', link: '/meus-pedidos' },
    ],
  },
  {
    title: 'Categorias',
    informations: [
      { text: 'Camisetas', link: '/categorias' },
      { text: 'Calças', link: '/categorias' },
      { text: 'Bonés', link: '/categorias' },
      { text: 'Headphones', link: '/categorias' },
      { text: 'Tênis', link: '/products?filter=t%C3%AAnis' },
    ],
  },
  {
    title: 'Contato',
    informations: [
      { text: 'Av. Santos Dumont, 1510 - 1º andar - Aldeota, Fortaleza - CE, 60150-161', link: '/contato' },
      { text: '(85) 3051-3411', link: 'tel:+558530513411' },
    ],
  },
];
