import { Link } from 'react-router-dom';

import { formatPrice, getDiscountPercent } from '../../utils/format.js';
import './ProductCard.css';

function ProductCard({ id, image, name, category, price, priceDiscount }) {
  const hasDiscount = priceDiscount !== undefined && priceDiscount !== null;

  return (
    <Link to={`/product/${id}`} className="product-card">
      <div className="product-card__picture">
        <img src={image} alt={name} width="292" height="321" loading="lazy" />
        {hasDiscount && (
          <span className="product-card__tag">
            {getDiscountPercent(price, priceDiscount)}% OFF
          </span>
        )}
      </div>
      {category && <p className="product-card__category">{category}</p>}
      <h3 className="product-card__name">{name}</h3>
      <p className="product-card__prices">
        <span className={hasDiscount ? 'product-card__price is-old' : 'product-card__price'}>
          {formatPrice(price)}
        </span>
        {hasDiscount && (
          <span className="product-card__price">{formatPrice(priceDiscount)}</span>
        )}
      </p>
    </Link>
  );
}

export default ProductCard;
