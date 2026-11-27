import { NavLink, useLocation } from 'react-router-dom';

import { mainLinks } from '../../data/navigation.js';
import './MainNav.css';

function MainNav({ onNavigate }) {
  const { pathname } = useLocation();

  return (
    <nav className="main-nav" aria-label="Navegação principal">
      <ul>
        {mainLinks.map(({ text, to, alias }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              onClick={onNavigate}
              className={({ isActive }) =>
                isActive || pathname === alias ? 'main-nav__link is-active' : 'main-nav__link'
              }
            >
              {text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainNav;
