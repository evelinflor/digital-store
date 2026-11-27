import Layout from './Layout.jsx';
import Gallery from '../components/Gallery/Gallery.jsx';
import Section from '../components/Section/Section.jsx';
import CollectionList from '../components/CollectionList/CollectionList.jsx';
import CategoryList from '../components/CategoryList/CategoryList.jsx';
import ProductListing from '../components/ProductListing/ProductListing.jsx';
import PromoBanner from '../components/PromoBanner/PromoBanner.jsx';
import { collections, homeSlides } from '../data/gallery.js';
import { products } from '../data/products.js';

function HomePage() {
  return (
    <Layout>
      <h1 className="visually-hidden">Digital Store</h1>
      <Gallery className="gallery--hero" images={homeSlides} width="1440" height="681" />

      <Section title="Coleções em destaque" titleAlign="center">
        <CollectionList collections={collections} />
      </Section>

      <CategoryList />

      <Section
        title="Produtos em alta"
        titleAlign="left"
        link={{ text: 'Ver todos', href: '/products' }}
      >
        <ProductListing products={products.slice(0, 8)} />
      </Section>

      <PromoBanner />
    </Layout>
  );
}

export default HomePage;
