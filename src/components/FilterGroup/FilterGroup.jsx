import { useId } from 'react';

import './FilterGroup.css';

/**
 * title: título do grupo
 * inputType: "checkbox" ou "radio"
 * options: [{ text, value? }]
 * selected / onChange: controlam as opções marcadas (opcionais)
 */
function FilterGroup({ title, inputType = 'checkbox', options, selected, onChange }) {
  const name = useId();

  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {options.map(({ text, value }) => {
        const optionValue = value ?? text;

        return (
          <label key={optionValue}>
            <input
              type={inputType}
              name={name}
              value={optionValue}
              // Sem "selected", o input funciona sozinho (não controlado).
              checked={selected ? selected.includes(optionValue) : undefined}
              onChange={() => onChange?.(optionValue)}
            />
            {text}
          </label>
        );
      })}
    </fieldset>
  );
}

export default FilterGroup;
