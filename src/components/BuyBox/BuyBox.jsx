import starIcon from '../../assets/star-icon.svg';
import { formatPrice } from '../../utils/format.js';
import './BuyBox.css';

function BuyBox({
  name,
  reference,
  stars,
  rating,
  price,
  priceDiscount,
  description,
  onBuy,
  children,
}) {
  const hasDiscount = priceDiscount !== undefined && priceDiscount !== null;

  return (
    <div className="buy-box">
      <h1 className="buy-box__name">{name}</h1>
      <p className="buy-box__reference">REF: {reference}</p>

      <div className="buy-box__evaluation">
        <span className="buy-box__stars">
          {stars}
          <img src={starIcon} alt="estrelas" />
        </span>
        <span className="buy-box__rating">({rating} avaliações)</span>
      </div>

      {/* Com desconto: preço novo em destaque e o original cortado ao lado. */}
      <p className="buy-box__prices">
        {hasDiscount && <span className="buy-box__price">{formatPrice(priceDiscount)}</span>}
        <span className={hasDiscount ? 'buy-box__price is-old' : 'buy-box__price'}>
          {formatPrice(price)}
        </span>
      </p>

      <div>
        <h2 className="buy-box__label">Descrição do produto</h2>
        <p className="buy-box__description">{description}</p>
      </div>

      {children}

      <button type="button" className="buy-box__button" onClick={onBuy}>
        COMPRAR
      </button>
    </div>
  );
}

export default BuyBox;
