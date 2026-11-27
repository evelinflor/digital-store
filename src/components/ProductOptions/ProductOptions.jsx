import { useState } from 'react';

import './ProductOptions.css';

/**
 * options: lista de textos ou cores
 * shape: "square" ou "circle"
 * type: "text" ou "color"
 * radius: border-radius usado somente no formato "square"
 */
function ProductOptions({ title, options, shape = 'square', type = 'text', radius }) {
  const [selected, setSelected] = useState(null);

  return (
    <fieldset className="product-options">
      {title && <legend>{title}</legend>}
      <div className="product-options__list">
        {options.map((option) => {
          const isSelected = option === selected;
          const classes = [
            'product-options__item',
            `product-options__item--${shape}`,
            `product-options__item--${type}`,
            isSelected ? 'is-selected' : '',
          ].join(' ');

          return (
            <button
              key={option}
              type="button"
              className={classes}
              style={shape === 'square' ? { borderRadius: radius } : undefined}
              onClick={() => setSelected(option)}
              aria-pressed={isSelected}
              aria-label={type === 'color' ? `Cor ${option}` : undefined}
            >
              {type === 'color' ? (
                <span className="product-options__color" style={{ backgroundColor: option }} />
              ) : (
                option
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default ProductOptions;
