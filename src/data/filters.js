// "key" é o nome do campo do produto que cada grupo filtra.
export const filterGroups = [
  {
    key: 'brand',
    title: 'Marca',
    inputType: 'checkbox',
    options: [
      { text: 'Adidas' },
      { text: 'Balenciaga' },
      { text: 'K-Swiss' },
      { text: 'Nike' },
      { text: 'Puma' },
      { text: "Levi's" },
    ],
  },
  {
    key: 'category',
    title: 'Categoria',
    inputType: 'checkbox',
    options: [
      { text: 'Esporte e lazer' },
      { text: 'Casual' },
      { text: 'Utilitário' },
      { text: 'Corrida' },
    ],
  },
  {
    key: 'gender',
    title: 'Gênero',
    inputType: 'checkbox',
    options: [{ text: 'Masculino' }, { text: 'Feminino' }, { text: 'Unissex' }],
  },
  {
    key: 'condition',
    title: 'Estado',
    inputType: 'radio',
    options: [{ text: 'Novo' }, { text: 'Usado' }],
  },
];

export const sortOptions = [
  { value: 'relevance', text: 'Mais relevantes' },
  { value: 'lowest', text: 'Menor preço' },
  { value: 'highest', text: 'Maior preço' },
];
