import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';
import { getCompanyData } from '../data/companyData';
import { getServicesData } from '../data/servicesData';
import { getClientsProjectsData } from '../data/clientProjectsData';

const STORAGE_KEY = 'vg_projetos_lang';

const LanguageContext = createContext(null);

function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) {
      return saved;
    }
  } catch {
    // Ignore localStorage access issues
  }
  return 'pt-BR';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(detectInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }

    const currentTranslations = translations[language] || translations['pt-BR'];
    document.documentElement.lang = language;
    if (currentTranslations?.meta?.title) {
      document.title = currentTranslations.meta.title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && currentTranslations?.meta?.description) {
      metaDesc.setAttribute('content', currentTranslations.meta.description);
    }
  }, [language]);

  const t = translations[language] || translations['pt-BR'];
  const company = getCompanyData(language);
  const services = getServicesData(language);
  const clientsProjects = getClientsProjectsData(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        company,
        services,
        clientsProjects
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
