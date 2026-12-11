import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import LanguageSwitcher from '../common/LanguageSwitcher';
import './Navbar.css';

export default function Navbar({ activePage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const handleNavClick = (pageId, e) => {
    e.preventDefault();
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'inicio', label: t.navbar.nav.inicio },
    { id: 'servicos', label: t.navbar.nav.servicos },
    { id: 'contato', label: t.navbar.nav.contato },
  ];

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Logo */}
        <a
          href="#inicio"
          className="navbar-logo"
          onClick={(e) => handleNavClick('inicio', e)}
          title={t.navbar.homeTitle}
        >
          <div className="logo-placeholder">
            <div className="logo-img-box">
              <img src="/vgLogo.png" alt="VG Projetos Logo" width={34} height={34} />
            </div>

            <div className="logo-text">
              <span className="brand-name">VG</span>
              <span className="brand-sub">PROJETOS</span>
            </div>
          </div>
        </a>

        {/* Menu Desktop */}
        <nav className="navbar-nav">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  type="button"
                  className={`nav-link ${activePage === item.id ? `active active-${item.id}` : ''}`}
                  onClick={(e) => handleNavClick(item.id, e)}
                >
                  {item.label}
                  {activePage === item.id && <span className={`active-indicator indicator-${item.id}`} />}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ações da Navbar: CTA Orçamento */}
        <div className="navbar-action">
          <button
            type="button"
            className="btn btn-secondary btn-nav-cta"
            onClick={(e) => handleNavClick('contato', e)}
          >
            {t.navbar.ctaDesktop}
          </button>
        </div>

        {/* Controles Mobile (Canto Superior Direito): Seletor de Idioma + Hamburger */}
        <div className="mobile-controls">
          <LanguageSwitcher compact />
          <button
            type="button"
            className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t.navbar.openMenuAria}
          >
            <span className="toggle-bar"></span>
            <span className="toggle-bar"></span>
            <span className="toggle-bar"></span>
          </button>
        </div>
      </div>

      {/* Seletor de Idioma Fixo no Cantinho Direito Superior (Exclusivo Desktop) */}
      <div className="navbar-desktop-lang-corner">
        <LanguageSwitcher desktopCorner />
      </div>

      {/* Menu Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`mobile-nav-link ${activePage === item.id ? `active active-${item.id}` : ''}`}
                  onClick={(e) => handleNavClick(item.id, e)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="mobile-cta-item">
              <button
                type="button"
                className="btn btn-primary"
                onClick={(e) => handleNavClick('contato', e)}
              >
                {t.navbar.ctaMobile}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
