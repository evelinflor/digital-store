import { useSearchParams } from 'react-router-dom';

import Layout from './Layout.jsx';
import Section from '../components/Section/Section.jsx';
import SortSelect from '../components/SortSelect/SortSelect.jsx';
import ProductFilters from '../components/ProductFilters/ProductFilters.jsx';
import ProductListing from '../components/ProductListing/ProductListing.jsx';
import { products } from '../data/products.js';
import { useProductFilters } from '../hooks/useProductFilters.js';
import './ProductListingPage.css';

function getResultsTitle(total, search) {
  const count = `${total} ${total === 1 ? 'produto' : 'produtos'}`;
  return search ? `Resultados para "${search}" - ${count}` : `${count} encontrados`;
}

function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('filter') ?? '';
  const { visibleProducts, selected, sort, setSort, toggleFilter, clearFilters, hasFilters } =
    useProductFilters(products, search);

  return (
    <Layout>
      <div className="container listing-page">
        <aside className="listing-page__sidebar">
          <SortSelect value={sort} onChange={setSort} />
          <ProductFilters
            selected={selected}
            onToggle={toggleFilter}
            onClear={clearFilters}
            hasFilters={hasFilters}
          />
        </aside>

        <Section
          className="listing-page__results"
          title={getResultsTitle(visibleProducts.length, search)}
          titleAlign="left"
        >
          <ProductListing
            products={visibleProducts}
            emptyMessage="Nenhum produto encontrado. Tente outra busca ou limpe os filtros."
          />
        </Section>
      </div>
    </Layout>
  );
}

export default ProductListingPage;
