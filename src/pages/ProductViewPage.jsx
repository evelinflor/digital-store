import { useParams } from 'react-router-dom';

import Layout from './Layout.jsx';
import PlaceholderPage from './PlaceholderPage.jsx';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb.jsx';
import ProductDetails from '../components/ProductDetails/ProductDetails.jsx';
import Section from '../components/Section/Section.jsx';
import ProductListing from '../components/ProductListing/ProductListing.jsx';
import { findProductById, products } from '../data/products.js';

function ProductViewPage() {
  const { id } = useParams();
  const product = findProductById(id);

  if (!product) {
    return <PlaceholderPage title="Produto não encontrado" />;
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <Layout>
      <Breadcrumb brand={product.brand} current={product.name} />
      {/* A "key" reinicia a galeria e as opções quando o produto muda. */}
      <ProductDetails key={product.id} product={product} />
      <Section
        title="Produtos recomendados"
        titleAlign="left"
        link={{ text: 'Ver todos', href: '/products' }}
      >
        <ProductListing products={related} />
      </Section>
    </Layout>
  );
}

export default ProductViewPage;
