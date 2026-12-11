import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ClientLogo } from '../components/common/ClientsCarousel';
import './ClientProjects.css';

// Componente de Imagem Técnica (Desktop)
function ProjectImagePlaceholder({ type, imageInfo, t }) {
  const isBefore = type === 'before';
  const imageUrl = imageInfo?.url || imageInfo?.image;

  return (
    <div className={`project-image-card ${isBefore ? 'image-before' : 'image-after'}`}>
      <div className="image-card-header">
        <span className={`image-tag ${isBefore ? 'tag-before' : 'tag-after'}`}>
          {imageInfo?.tag || (isBefore ? t.projects.tagBefore : t.projects.tagAfter)}
        </span>
        <span className="cad-blueprint-indicator">CAD IMG REF# </span>
      </div>

      <div className="image-placeholder-canvas">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageInfo.title || (isBefore ? t.projects.tagBefore : t.projects.tagAfter)}
            className="project-real-image"
          />
        ) : (
          <>
            <div className="blueprint-grid" />
            <div className="placeholder-visual">
              {isBefore ? (
                <svg viewBox="0 0 120 120" className="cad-icon-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="25" width="70" height="70" stroke="var(--logo-red)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M25 25L95 95M95 25L25 95" stroke="var(--logo-red)" strokeWidth="1.2" strokeOpacity="0.5" />
                  <circle cx="60" cy="60" r="18" stroke="var(--logo-red)" strokeWidth="1.5" />
                  <text x="60" y="112" textAnchor="middle" fill="var(--logo-red)" fontSize="9" fontFamily="monospace">
                    {t.projects.svgErrorText}
                  </text>
                </svg>
              ) : (
                <svg viewBox="0 0 120 120" className="cad-icon-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" stroke="var(--logo-green)" strokeWidth="1.8" fill="var(--logo-green-soft)" />
                  <line x1="60" y1="20" x2="60" y2="100" stroke="var(--logo-green)" strokeWidth="1.2" strokeDasharray="3 2" />
                  <line x1="25" y1="40" x2="95" y2="80" stroke="var(--logo-green)" strokeWidth="1" strokeOpacity="0.4" />
                  <circle cx="60" cy="60" r="12" fill="none" stroke="var(--text-primary)" strokeWidth="1.4" />
                  <text x="60" y="115" textAnchor="middle" fill="var(--logo-green)" fontSize="9" fontFamily="monospace">
                    {t.projects.svgApprovedText}
                  </text>
                </svg>
              )}
            </div>

            <div className="image-placeholder-info">
              <span className="image-placeholder-label">{t.projects.placeholderLabel}</span>
              <span className="image-placeholder-dims">{t.projects.placeholderDims}</span>
            </div>
          </>
        )}
      </div>

      <div className="image-card-caption">
        <h5 className="image-caption-title">{imageInfo?.title}</h5>
        <p className="image-caption-desc">{imageInfo?.description}</p>
      </div>
    </div>
  );
}

// Componente de Imagens Antes & Depois com Setinhas Simples (Mobile & Tablet)
function BeforeAfterSimpleMobile({ beforeImage, afterImage, t }) {
  const [activeView, setActiveView] = useState('before');

  const beforeUrl = beforeImage?.url || beforeImage?.image;
  const afterUrl = afterImage?.url || afterImage?.image;

  const isBefore = activeView === 'before';
  const currentImageInfo = isBefore ? beforeImage : afterImage;
  const currentUrl = isBefore ? beforeUrl : afterUrl;

  const toggleView = () => {
    setActiveView((prev) => (prev === 'before' ? 'after' : 'before'));
  };

  return (
    <div className={`before-after-simple-card ${isBefore ? 'shadow-before-active' : 'shadow-after-active'}`}>
      <div className="simple-card-header">
        <div className="simple-status-badge">
          <span className={`image-tag ${isBefore ? 'tag-before' : 'tag-after'}`}>
            {currentImageInfo?.tag || (isBefore ? t.projects.tagBefore : t.projects.tagAfter)}
          </span>
          <span className="simple-step-indicator">
            {isBefore ? '1 / 2' : '2 / 2'}
          </span>
        </div>
      </div>

      <div className="simple-canvas-wrapper" onClick={toggleView}>
        <button
          type="button"
          className="simple-floating-arrow arrow-left"
          onClick={(e) => {
            e.stopPropagation();
            toggleView();
          }}
          aria-label={t.projects.prevImageAria}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {currentUrl ? (
          <img
            src={currentUrl}
            alt={currentImageInfo?.title || (isBefore ? t.projects.tagBefore : t.projects.tagAfter)}
            className={`simple-canvas-img ${isBefore ? 'img-red-shadow' : 'img-green-shadow'}`}
          />
        ) : (
          <div className={`simple-fallback-canvas ${isBefore ? 'fallback-red' : 'fallback-green'}`}>
            <div className="blueprint-grid" />
            <div className="placeholder-visual">
              {isBefore ? (
                <svg viewBox="0 0 120 120" className="cad-icon-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="25" width="70" height="70" stroke="var(--logo-red)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="60" cy="60" r="18" stroke="var(--logo-red)" strokeWidth="1.5" />
                </svg>
              ) : (
                <svg viewBox="0 0 120 120" className="cad-icon-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" stroke="var(--logo-green)" strokeWidth="1.8" fill="var(--logo-green-soft)" />
                  <line x1="60" y1="20" x2="60" y2="100" stroke="var(--logo-green)" strokeWidth="1.2" strokeDasharray="3 2" />
                  <circle cx="60" cy="60" r="12" fill="none" stroke="var(--text-primary)" strokeWidth="1.4" />
                </svg>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          className="simple-floating-arrow arrow-right"
          onClick={(e) => {
            e.stopPropagation();
            toggleView();
          }}
          aria-label={t.projects.nextImageAria}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="simple-card-caption">
        <h5 className="simple-caption-title">
          {currentImageInfo?.title || (isBefore ? t.projects.fallbackBeforeTitle : t.projects.fallbackAfterTitle)}
        </h5>
        <p className="simple-caption-desc">{currentImageInfo?.description}</p>
        <span className="simple-hint-text">
          {isBefore ? t.projects.hintToAfter : t.projects.hintToBefore}
        </span>
      </div>
    </div>
  );
}

// Componente Accordion/Dropbox para Mobile & Tablet
function MethodologyAccordionItemMobile({ step, type, subtitle, content, t }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`methodology-accordion-item card-${type} ${isOpen ? 'is-open' : 'is-closed'}`}>
      <button
        type="button"
        className="methodology-accordion-header"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <div className="accordion-header-left">
          <span className="methodology-step">{step}</span>
        </div>
        <div className="accordion-toggle-indicator">
          <span className="toggle-label">{isOpen ? t.projects.toggleHide : t.projects.toggleShow}</span>
          <span className="accordion-chevron-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      <div className={`methodology-accordion-body ${isOpen ? 'visible' : ''}`}>
        <div className="methodology-body-content">
          <h5 className="methodology-subtitle">{subtitle}</h5>
          <p className="methodology-text">{content}</p>
        </div>
      </div>
    </div>
  );
}

export default function ClientProjects({ onNavigate, targetServiceId, targetClientId }) {
  const { t, clientsProjects } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
    let timer;
    if (targetServiceId) {
      timer = setTimeout(() => {
        const element = document.getElementById(`service-type-${targetServiceId}`);
        if (element) {
          setHighlightedId(`service-type-${targetServiceId}`);
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    } else if (targetClientId) {
      timer = setTimeout(() => {
        const element = document.getElementById(`client-${targetClientId}`);
        if (element) {
          setHighlightedId(`client-${targetClientId}`);
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [targetServiceId, targetClientId]);

  const filteredClients =
    selectedFilter === 'all'
      ? clientsProjects
      : clientsProjects.filter((c) => c.id === selectedFilter);

  return (
    <div className="client-projects-page fade-in">
      {/* Hero da Página de Projetos */}
      <section className="client-projects-hero">
        <div className="container">
          <div className="projects-hero-main">
            <h1 className="projects-page-title">
              {t.projects.heroTitle}
            </h1>
            <br />
            <p className="projects-page-lead">
              {t.projects.heroLeadPart1}
              <strong>VG PROJETOS</strong>
              {t.projects.heroLeadPart2}
            </p>
            <br />
          </div>

          {/* Barra de Filtro Rápido por Cliente - Apenas Ícones */}
          <div className="clients-filter-bar">
            <span className="filter-label">{t.projects.filterLabel}</span>
            <div className="filter-chips">
              <button
                type="button"
                className={`filter-chip-all ${selectedFilter === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('all')}
              >
                {t.projects.filterAll}
              </button>
              {clientsProjects.map((client) => (
                <button
                  key={client.id}
                  type="button"
                  className={`filter-chip-icon-only ${selectedFilter === client.id ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(client.id)}
                  title={`${client.name} (${client.segment})`}
                >
                  <ClientLogo
                    iconType={client.logoIcon}
                    logoUrl={client.logoUrl}
                    altText={t.carousel.logoAlt}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lista de Clientes e seus Serviços Prestados */}
      <section className="clients-projects-list-section">
        <div className="container">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              id={`client-${client.id}`}
              className={`client-group-card ${highlightedId === `client-${client.id}` ? 'highlight-pulse' : ''}`}
            >
              {/* Cabeçalho do Cliente */}
              <div className="client-group-header">
                <div className="client-group-brand">
                  <div className="client-logo-box-30-card">
                    <ClientLogo
                      iconType={client.logoIcon}
                      logoUrl={client.logoUrl}
                      altText={t.carousel.logoAlt}
                    />
                  </div>
                  <div className="client-group-info">
                    <h2 className="client-group-name">{client.name}</h2>
                    <p className="client-group-desc">{client.description}</p>
                    <div className="client-services-types-pills">
                      {client.projects.map((project) => (
                        <span key={project.id} className="service-type-pill">
                          {project.serviceTypeName}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="badge client-segment-badge">{client.segment}</span>
              </div>

              {/* Serviços Prestados para este Cliente */}
              <div className="client-services-container">
                {client.projects.map((project, pIndex) => (
                  <article
                    key={project.id}
                    id={`service-type-${project.serviceTypeId}`}
                    className={`service-case-study ${highlightedId === `service-type-${project.serviceTypeId}` ? 'highlight-pulse' : ''}`}
                  >
                    <div className="case-study-header">
                      <div className="case-study-title-area">
                        <span className="case-service-badge">
                          {t.projects.servicePrefix} {project.serviceTypeName}
                        </span>
                        <h3 className="case-project-title">
                          {pIndex + 1}. {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* --- DESKTOP ONLY: Metodologia em 3 Caixas Lado a Lado --- */}
                    <div className="methodology-grid methodology-desktop-only">
                      <div className="methodology-card card-problem">
                        <div className="methodology-card-header">
                          <span className="methodology-step">{t.projects.desktopSteps.problem}</span>
                        </div>
                        <p className="methodology-text">{project.problem}</p>
                      </div>

                      <div className="methodology-card card-solution">
                        <div className="methodology-card-header">
                          <span className="methodology-step">{t.projects.desktopSteps.solution}</span>
                        </div>
                        <p className="methodology-text">{project.technicalSolution}</p>
                      </div>

                      <div className="methodology-card card-result">
                        <div className="methodology-card-header">
                          <span className="methodology-step">{t.projects.desktopSteps.result}</span>
                        </div>
                        <p className="methodology-text">{project.result}</p>
                      </div>
                    </div>

                    {/* --- MOBILE & TABLET ONLY: Accordion / Dropbox --- */}
                    <div className="methodology-accordion-group methodology-mobile-only">
                      <MethodologyAccordionItemMobile
                        step={t.projects.mobileSteps.problem}
                        type="problem"
                        subtitle={t.projects.mobileSteps.problemSub}
                        content={project.problem}
                        t={t}
                      />
                      <MethodologyAccordionItemMobile
                        step={t.projects.mobileSteps.solution}
                        type="solution"
                        subtitle={t.projects.mobileSteps.solutionSub}
                        content={project.technicalSolution}
                        t={t}
                      />
                      <MethodologyAccordionItemMobile
                        step={t.projects.mobileSteps.result}
                        type="result"
                        subtitle={t.projects.mobileSteps.resultSub}
                        content={project.result}
                        t={t}
                      />
                    </div>

                    {/* Evidência Visual */}
                    <div className="case-study-images-section">
                      <div className="case-images-header">
                        <h4>{t.projects.visualEvidenceTitle}</h4>
                        <span className="case-images-note mobile-only-inline">{t.projects.mobileSwitchNote}</span>
                      </div>

                      {/* --- DESKTOP ONLY: 2 Imagens Lado a Lado --- */}
                      <div className="before-after-grid images-desktop-only">
                        <ProjectImagePlaceholder
                          type="before"
                          imageInfo={project.images.before}
                          t={t}
                        />
                        <ProjectImagePlaceholder
                          type="after"
                          imageInfo={project.images.after}
                          t={t}
                        />
                      </div>

                      {/* --- MOBILE & TABLET ONLY: Setinhas para Alternar --- */}
                      <div className="images-mobile-only">
                        <BeforeAfterSimpleMobile
                          beforeImage={project.images.before}
                          afterImage={project.images.after}
                          t={t}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="client-projects-cta">
        <div className="container">
          <div className="projects-cta-box">
            <div>
              <h2>{t.projects.ctaTitle}</h2>
              <p>{t.projects.ctaDesc}</p>
            </div>
            <div className="projects-cta-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('servicos')}
              >
                {t.projects.ctaExploreBtn}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contato')}
              >
                {t.projects.ctaQuoteBtn}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
