import { Link } from 'react-router-dom';

import logoHeader from '../../assets/logo-header.svg';
import logoFooter from '../../assets/logo-footer.svg';
import './Logo.css';

/** variant: "header" (colorida) ou "footer" (branca). */
function Logo({ variant = 'header' }) {
  const source = variant === 'footer' ? logoFooter : logoHeader;

  return (
    <Link to="/" className="logo">
      <img src={source} alt="Digital Store" width="253" height="44" />
    </Link>
  );
}

export default Logo;
