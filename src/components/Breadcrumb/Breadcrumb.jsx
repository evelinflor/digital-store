import { Link } from 'react-router-dom';

import './Breadcrumb.css';

function Breadcrumb({ brand, current }) {
  return (
    <nav className="container breadcrumb" aria-label="Você está em">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/products">Produtos</Link>
        </li>
        <li>
          <Link to={`/products?filter=${encodeURIComponent(brand)}`}>{brand}</Link>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export default Breadcrumb;
