import { useState } from 'react';

import { filterGroups } from '../data/filters.js';
import { getFinalPrice, normalizeText } from '../utils/format.js';

const sorters = {
  lowest: (a, b) => getFinalPrice(a) - getFinalPrice(b),
  highest: (a, b) => getFinalPrice(b) - getFinalPrice(a),
};

function matchesSearch(product, search) {
  const content = `${product.name} ${product.brand} ${product.category}`;
  return normalizeText(content).includes(normalizeText(search));
}

/**
 * Concentra a lógica da listagem: busca, filtros e ordenação.
 * A lista visível é calculada a cada renderização, sem estado duplicado.
 */
export function useProductFilters(products, search) {
  const [selected, setSelected] = useState({});
  const [sort, setSort] = useState('relevance');

  function toggleFilter(key, value, inputType) {
    setSelected((current) => {
      const values = current[key] ?? [];

      if (inputType === 'radio') return { ...current, [key]: [value] };

      const nextValues = values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value];

      return { ...current, [key]: nextValues };
    });
  }

  function clearFilters() {
    setSelected({});
  }

  const filtered = products.filter(
    (product) =>
      matchesSearch(product, search) &&
      filterGroups.every(({ key }) => {
        const values = selected[key] ?? [];
        return values.length === 0 || values.includes(product[key]);
      }),
  );

  const visibleProducts = sorters[sort] ? filtered.toSorted(sorters[sort]) : filtered;
  const hasFilters = Object.values(selected).some((values) => values.length > 0);

  return { visibleProducts, selected, sort, setSort, toggleFilter, clearFilters, hasFilters };
}
