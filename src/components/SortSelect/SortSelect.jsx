import { sortOptions } from '../../data/filters.js';
import './SortSelect.css';

function SortSelect({ value, onChange }) {
  return (
    <label className="sort-select">
      <span>Ordenar por</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SortSelect;
