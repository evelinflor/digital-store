import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import './SearchBar.css';

function SearchBar() {
  const [searchParams] = useSearchParams();
  const currentSearch = searchParams.get('filter') ?? '';

  // A "key" recria o formulário quando a busca da URL muda (ex.: botão "voltar").
  return <SearchForm key={currentSearch} initialValue={currentSearch} />;
}

function SearchForm({ initialValue }) {
  const [term, setTerm] = useState(initialValue);
  const navigate = useNavigate();

  // O envio do formulário cobre o clique na lupa e a tecla Enter.
  function handleSubmit(event) {
    event.preventDefault();
    const value = term.trim();
    navigate(value ? `/products?filter=${encodeURIComponent(value)}` : '/products');
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Pesquisar produto..."
        aria-label="Pesquisar produto"
      />
      <button type="submit" aria-label="Buscar">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m16.5 16.5 4.5 4.5" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}

export default SearchBar;
