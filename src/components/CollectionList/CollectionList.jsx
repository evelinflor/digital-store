import { Link } from 'react-router-dom';

import './CollectionList.css';

function CollectionList({ collections }) {
  return (
    <ul className="collection-list">
      {collections.map(({ image, title, search }) => (
        <li key={image}>
          <img src={image} alt={title} />
          <div className="collection-list__actions">
            <span>30% OFF</span>
            <Link
              to={search ? `/products?filter=${search}` : '/products'}
              aria-label={`Comprar: ${title}`}
            >
              Comprar
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default CollectionList;
