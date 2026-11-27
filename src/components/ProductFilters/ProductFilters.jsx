import { useState } from 'react';

import FilterGroup from '../FilterGroup/FilterGroup.jsx';
import { filterGroups } from '../../data/filters.js';
import './ProductFilters.css';

function ProductFilters({ selected, onToggle, onClear, hasFilters }) {
  // Só tem efeito no celular, onde o painel começa fechado.
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={isOpen ? 'product-filters is-open' : 'product-filters'}>
      <div className="product-filters__header">
        <h2>Filtrar por</h2>
        {hasFilters && (
          <button type="button" className="product-filters__clear" onClick={onClear}>
            Limpar filtros
          </button>
        )}
        <button
          type="button"
          className="product-filters__toggle"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>

      <div className="product-filters__groups">
        {filterGroups.map(({ key, title, inputType, options }) => (
          <FilterGroup
            key={key}
            title={title}
            inputType={inputType}
            options={options}
            selected={selected[key] ?? []}
            onChange={(value) => onToggle(key, value, inputType)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductFilters;
