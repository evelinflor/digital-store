import { Route, Routes } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductListingPage from './pages/ProductListingPage.jsx';
import ProductViewPage from './pages/ProductViewPage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* A documentação cita "/products" (busca e "Ver todos") e "/produtos" (rota da página). */}
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/produtos" element={<ProductListingPage />} />
        <Route path="/product/:id" element={<ProductViewPage />} />
        <Route path="/categorias" element={<PlaceholderPage title="Categorias" />} />
        <Route path="/meus-pedidos" element={<PlaceholderPage title="Meus Pedidos" />} />
        <Route path="/login" element={<PlaceholderPage title="Entrar" />} />
        <Route path="/cadastro" element={<PlaceholderPage title="Cadastre-se" />} />
        <Route path="*" element={<PlaceholderPage title="Página em construção" />} />
      </Routes>
    </>
  );
}

export default App;
