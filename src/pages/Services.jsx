import { useLanguage } from '../i18n/LanguageContext';
import ServiceCard from '../components/common/ServiceCard';
import ClientsCarousel from '../components/common/ClientsCarousel';
import './Services.css';

export default function Services({ onNavigate }) {
  const { t, company, services } = useLanguage();

  return (
    <div className="services-page fade-in">
      {/* Topo / Apresentação Institucional da Empresa */}
      <section className="services-hero">
        <div className="container services-hero-container">
          <div className="services-hero-top">
            <h1 className="services-page-title">
              {t.services.heroTitle}
            </h1>
            <p className="services-company-description">
              {company.aboutDescription}
            </p>
          </div>

          <div className="services-pillars-row">
            <div className="pillar-item pillar-item-blue">
              <span className="pillar-num">01</span>
              <div className="pillar-text">
                <h4>{t.services.pillars[0].title}</h4>
                <p>{t.services.pillars[0].desc}</p>
              </div>
            </div>
            <div className="pillar-item pillar-item-red">
              <span className="pillar-num">02</span>
              <div className="pillar-text">
                <h4>{t.services.pillars[1].title}</h4>
                <p>{t.services.pillars[1].desc}</p>
              </div>
            </div>
            <div className="pillar-item pillar-item-green">
              <span className="pillar-num">03</span>
              <div className="pillar-text">
                <h4>{t.services.pillars[2].title}</h4>
                <p>{t.services.pillars[2].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de 4 cards por linha */}
      <section className="services-grid-section">
        <div className="container">
          <div className="grid-section-header">
            <div>
              <span className="badge">{t.services.catalogBadge}</span>
              <h2>{t.services.catalogTitle}</h2>
            </div>
            <p className="grid-hint">
              {t.services.gridHint}
            </p>
          </div>

          <div className="services-grid-4-container">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={() => onNavigate('contato')}
                onViewExample={(serviceId) => onNavigate('projetos-clientes', { targetServiceId: serviceId })}
              />
            ))}
          </div>

          {/* Carrossel de Clientes e Exemplos Práticos */}
          <div className="clients-examples">
            <ClientsCarousel onNavigate={onNavigate} />
          </div>
        </div>
      </section>
    </div>
  );
}
