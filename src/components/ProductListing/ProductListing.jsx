import ProductCard from '../ProductCard/ProductCard.jsx';
import './ProductListing.css';

/** products: [{ id, name, image, price, priceDiscount? }] */
function ProductListing({ products, emptyMessage = 'Nenhum produto disponível.' }) {
  if (products.length === 0) {
    return <p className="product-listing__empty">{emptyMessage}</p>;
  }

  return (
    <ul className="product-listing">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard {...product} />
        </li>
      ))}
    </ul>
  );
}

export default ProductListing;
