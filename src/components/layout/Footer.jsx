import { useLanguage } from '../../i18n/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t, company } = useLanguage();

  return (
    <footer>
      {/* Linha de Copyright */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>© {new Date().getFullYear()} {company.name}. {t.footer.rights}</p>
          <p className="footer-bottom-tag">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
