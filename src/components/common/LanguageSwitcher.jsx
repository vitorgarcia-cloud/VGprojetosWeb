import { useState, useRef, useEffect } from 'react';
import { SUPPORTED_LANGUAGES } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import './LanguageSwitcher.css';

function FlagIcon({ code }) {
  if (code === 'pt-BR') {
    return (
      <svg className="lang-flag-svg" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#009b3a" />
        <polygon points="12,2 21.5,8 12,14 2.5,8" fill="#fedf00" />
        <circle cx="12" cy="8" r="3.4" fill="#002776" />
        <path d="M8.8 7.3C10.8 6.7 13.3 7.1 15.2 8.5" stroke="#ffffff" strokeWidth="0.8" fill="none" />
      </svg>
    );
  }

  if (code === 'pt-PT') {
    return (
      <svg className="lang-flag-svg" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#ff0000" />
        <path d="M2 0H9.5V16H2C0.9 16 0 15.1 0 14V2C0 0.9 0.9 0 2 0Z" fill="#006600" />
        <circle cx="9.5" cy="8" r="3.1" fill="#ffcc00" />
        <rect x="8.2" y="6.6" width="2.6" height="2.8" rx="0.5" fill="#ffffff" stroke="#cc0000" strokeWidth="0.6" />
      </svg>
    );
  }

  // English (UK/US split or clean US/International English flag)
  return (
    <svg className="lang-flag-svg" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="24" height="16" rx="2" fill="#b22234" />
      <path
        d="M0 2.46H24M0 4.92H24M0 7.38H24M0 9.85H24M0 12.31H24M0 14.77H24"
        stroke="#ffffff"
        strokeWidth="1.23"
      />
      <rect width="10.5" height="8.6" rx="1" fill="#3c3b6e" />
      <circle cx="2.5" cy="2.3" r="0.65" fill="#ffffff" />
      <circle cx="5.2" cy="2.3" r="0.65" fill="#ffffff" />
      <circle cx="7.9" cy="2.3" r="0.65" fill="#ffffff" />
      <circle cx="3.8" cy="4.3" r="0.65" fill="#ffffff" />
      <circle cx="6.5" cy="4.3" r="0.65" fill="#ffffff" />
      <circle cx="2.5" cy="6.3" r="0.65" fill="#ffffff" />
      <circle cx="5.2" cy="6.3" r="0.65" fill="#ffffff" />
      <circle cx="7.9" cy="6.3" r="0.65" fill="#ffffff" />
    </svg>
  );
}

export default function LanguageSwitcher({ compact = false, desktopCorner = false }) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const currentLang =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (code) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div
      className={`lang-switcher ${compact ? 'lang-switcher-compact' : ''} ${desktopCorner ? 'lang-switcher-desktop' : ''}`}
      ref={containerRef}
    >
      <button
        type="button"
        className={`lang-switcher-btn ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.navbar.langAria}
        title={t.navbar.langAria}
      >
        <FlagIcon code={currentLang.code} />
        <span className="lang-code-label">{currentLang.shortLabel}</span>
        <svg
          className="lang-chevron-svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ul className="lang-dropdown-menu" role="listbox" aria-label={t.navbar.langAria}>
          {SUPPORTED_LANGUAGES.map((item) => {
            const isActive = item.code === language;
            return (
              <li key={item.code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  className={`lang-dropdown-option ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelect(item.code)}
                >
                  <FlagIcon code={item.code} />
                  <div className="lang-option-texts">
                    <span className="lang-option-name">{item.name}</span>
                    <span className="lang-option-short">{item.shortLabel}</span>
                  </div>
                  {isActive && (
                    <span className="lang-active-check" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
