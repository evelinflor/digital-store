import { useState } from 'react';
import { Link } from 'react-router-dom';

import Logo from '../Logo/Logo.jsx';
import SearchBar from '../SearchBar/SearchBar.jsx';
import MainNav from '../MainNav/MainNav.jsx';
import miniCart from '../../assets/mini-cart.svg';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__content">
        <button
          type="button"
          className="header__toggle"
          aria-label="Abrir ou fechar o menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="header__logo">
          <Logo />
        </div>

        <div className="header__search">
          <SearchBar />
        </div>

        {/* O carrinho é apenas visual, conforme a documentação. */}
        <div className="header__cart">
          <img src={miniCart} alt="Carrinho de compras" width="25" height="26" />
          <span className="header__badge" aria-hidden="true">
            2
          </span>
        </div>

        <div className={isMenuOpen ? 'header__menu is-open' : 'header__menu'}>
          <div className="header__auth">
            <Link to="/cadastro" className="header__signup">
              Cadastre-se
            </Link>
            <Link to="/login" className="button-primary header__login">
              Entrar
            </Link>
          </div>
          <div className="header__nav">
            <MainNav onNavigate={closeMenu} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
