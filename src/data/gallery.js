export const homeSlides = Array.from({ length: 8 }, (_, index) => ({
  src: `/home-slide-${index + 1}.jpeg`,
}));

// O nome "produc-image" (sem o "t") vem dos arquivos do repositório base.
export const productImages = Array.from({ length: 5 }, (_, index) => ({
  src: `/produc-image-${index + 1}.jpeg`,
}));

export const sizeOptions = ['39', '40', '41', '42', '43'];

export const colorOptions = ['#6feeff', '#ff6969', '#5c5c5c', '#6d70b7'];

export const collections = [
  { image: '/collection-1.png', title: 'Novo drop Supreme', search: '' },
  { image: '/collection-2.png', title: 'Coleção Adidas', search: 'adidas' },
  { image: '/collection-3.png', title: 'Novo Beats Bass', search: '' },
];
