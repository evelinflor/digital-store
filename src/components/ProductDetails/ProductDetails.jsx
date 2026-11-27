import { useState } from 'react';

import Gallery from '../Gallery/Gallery.jsx';
import BuyBox from '../BuyBox/BuyBox.jsx';
import ProductOptions from '../ProductOptions/ProductOptions.jsx';
import { colorOptions, productImages, sizeOptions } from '../../data/gallery.js';
import './ProductDetails.css';

function ProductDetails({ product }) {
  const [wasBought, setWasBought] = useState(false);

  return (
    <div className="container product-details">
      <Gallery images={productImages} width="700px" height="570px" radius="4px" showThumbs />

      <BuyBox
        name={product.name}
        reference={product.reference}
        stars={product.stars}
        rating={product.rating}
        price={product.price}
        priceDiscount={product.priceDiscount}
        description={product.description}
        onBuy={() => setWasBought(true)}
      >
        <ProductOptions title="Tamanho" options={sizeOptions} shape="square" radius="8px" />
        <ProductOptions title="Cor" options={colorOptions} shape="circle" type="color" />
        {wasBought && (
          <p className="product-details__feedback" role="status">
            Compra simulada: este projeto não tem carrinho nem pagamento.
          </p>
        )}
      </BuyBox>
    </div>
  );
}

export default ProductDetails;
