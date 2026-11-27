import { Link } from 'react-router-dom';

import './FooterInformations.css';

/** informations: [{ text, link }] */
function FooterInformations({ title, informations }) {
  return (
    <div className="footer-informations">
      <h2>{title}</h2>
      <ul>
        {informations.map(({ text, link }) => (
          <li key={text}>
            {/* Links internos usam o Router; os demais (tel:, https:) usam <a>. */}
            {link.startsWith('/') ? <Link to={link}>{text}</Link> : <a href={link}>{text}</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterInformations;
