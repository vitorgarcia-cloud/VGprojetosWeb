import { useLanguage } from '../i18n/LanguageContext';
import ServiceCard from '../components/common/ServiceCard';
import './Home.css';

export default function Home({ onNavigate }) {
  const { t, services } = useLanguage();
  const featuredServices = services.slice(0, 4);

  return (
    <div className="home-page fade-in">
      {/* Banner Principal / Hero */}
      <section className="hero-banner">
        <div className="container hero-container">

          {/* Topo do Hero: Título e Descrição */}
          <div className="hero-top-content">
            <h1 className="hero-title">
              {t.home.heroTitle}
            </h1>

            <p className="hero-description">
              {t.home.heroDescription}
            </p>
          </div>

          {/* Base do Hero: Botões de Ação na parte inferior */}
          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary btn-hero-lg"
              onClick={() => onNavigate('contato')}
            >
              {t.home.ctaPrimary}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-hero-lg"
              onClick={() => onNavigate('servicos')}
            >
              {t.home.ctaSecondary}
            </button>
          </div>

        </div>
      </section>

      {/* Seção Prévia de Serviços */}
      <section className="home-services-preview">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">{t.home.specialtiesTitle}</h2>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('servicos')}
            >
              {t.home.viewAllServices} &rarr;
            </button>
          </div>

          <div className="services-grid-4">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={() => onNavigate('contato')}
                onViewExample={(serviceId) => onNavigate('projetos-clientes', { targetServiceId: serviceId })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Banner de Chamada para Ação Intermediário */}
      <section className="home-cta-section">
        <div className="container">
          <div className="cta-box">
            <div className="cta-box-text">
              <h2>{t.home.ctaBoxTitle}</h2>
              <p>{t.home.ctaBoxDesc}</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('contato')}
            >
              {t.home.ctaBoxBtn}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
