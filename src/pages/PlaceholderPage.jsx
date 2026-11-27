import { Link } from 'react-router-dom';

import Layout from './Layout.jsx';
import './PlaceholderPage.css';

function PlaceholderPage({ title }) {
  return (
    <Layout>
      <div className="container placeholder-page">
        <h1>{title}</h1>
        <p>Este conteúdo não faz parte do escopo atual do projeto.</p>
        <Link to="/" className="button-primary">
          Voltar para a Home
        </Link>
      </div>
    </Layout>
  );
}

export default PlaceholderPage;
