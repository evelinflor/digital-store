import Logo from '../Logo/Logo.jsx';
import FooterInformations from '../FooterInformations/FooterInformations.jsx';
import { footerColumns } from '../../data/navigation.js';
import facebook from '../../assets/facebook.svg';
import instagram from '../../assets/instagram.svg';
import twitter from '../../assets/twitter.svg';
import './Footer.css';

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com', icon: facebook },
  { name: 'Instagram', href: 'https://www.instagram.com', icon: instagram },
  { name: 'Twitter', href: 'https://x.com', icon: twitter },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__columns">
          <div className="footer__about">
            <Logo variant="footer" />
            <p>
              <p>
  A Digital Store reúne tênis para o esporte e o dia a dia, com modelos de diferentes
  marcas e estilos.
              </p>
            </p>
            <ul className="footer__social">
              {socialLinks.map(({ name, href, icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={name}>
                    <img src={icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerColumns.map((column) => (
            <FooterInformations key={column.title} {...column} />
          ))}
        </div>

        <hr />
        <p className="footer__copyright">© {currentYear} Digital Store</p>
      </div>
    </footer>
  );
}

export default Footer;
