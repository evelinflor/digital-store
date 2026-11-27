import { Link } from 'react-router-dom';

import Section from '../Section/Section.jsx';
import './CategoryList.css';

// Ícones simples desenhados para o projeto (somente o caminho do SVG).
const categories = [
  { name: 'Camisetas', to: '/categorias', icon: 'M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 3-7 3-8 0Z' },
  { name: 'Calças', to: '/categorias', icon: 'M7 3h10l2 18h-5l-2-11-2 11H5Z M7 6h10' },
  { name: 'Bonés', to: '/categorias', icon: 'M4 15a8 8 0 0 1 16 0Z M12 7V5 M4 15c-1 3 6 4 10 2' },
  { name: 'Headphones', to: '/categorias', icon: 'M4 17v-4a8 8 0 0 1 16 0v4 M4 14h3v6H4Z M17 14h3v6h-3Z' },
  { name: 'Tênis', to: '/products?filter=t%C3%AAnis', icon: 'M3 8l5 3 4-2 3 5 6 2v3H3Z M3 16h18 M10 12l2-1' },
];

function CategoryList() {
  return (
    <Section title="Coleções em destaque" titleAlign="center">
      <ul className="category-list">
        {categories.map(({ name, to, icon }) => (
          <li key={name}>
            <Link to={to}>
              <span className="category-list__icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default CategoryList;
