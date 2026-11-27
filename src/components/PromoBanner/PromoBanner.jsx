import { Link } from 'react-router-dom';

import './PromoBanner.css';

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="container promo-banner__content">
        <div className="promo-banner__picture">
          <img src="/produc-image-1.jpeg" alt="Par de tênis Air Jordan" loading="lazy" />
        </div>
        <div className="promo-banner__text">
          <p className="promo-banner__label">Oferta especial</p>
          <h2>Air Jordan edição de colecionador</h2>
          <p>
            <p>
             Um clássico do basquete que ganhou as ruas. Confira os modelos Jordan disponíveis
             na loja.
           </p>
          </p>
          <Link to="/products?filter=jordan" className="button-primary">
            Ver Oferta
          </Link>s
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
