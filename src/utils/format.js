const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatPrice(value) {
  return currency.format(value);
}

/** Preço que o cliente realmente paga (com desconto, quando houver). */
export function getFinalPrice(product) {
  return product.priceDiscount ?? product.price;
}

export function getDiscountPercent(price, priceDiscount) {
  return Math.round((1 - priceDiscount / price) * 100);
}

/** Remove acentos e maiúsculas para que "tenis" encontre "Tênis". */
export function normalizeText(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Converte 700, "700" ou "700px" em um valor CSS válido. */
export function toCssSize(value) {
  if (value === undefined || value === null || value === '') return undefined;
  return Number.isNaN(Number(value)) ? value : `${value}px`;
}
