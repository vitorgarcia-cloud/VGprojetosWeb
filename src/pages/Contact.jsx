import { useLanguage } from '../i18n/LanguageContext';
import ContactForm from '../components/contact/ContactForm';
import './Contact.css';

export default function Contact() {
  const { t, company } = useLanguage();

  const handleScrollDown = () => {
    const nextSection = document.querySelector('.contact-content-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="contact-page fade-in">
      <section className="contact-hero">
        <div className="container contact-hero-container">
          <div className="contact-hero-content">
            <h1 className="contact-title">{t.contact.heroTitle}</h1>
            <p className="contact-subtitle">
              {t.contact.heroSubtitle}
            </p>
          </div>

          {/* Seta para baixo estilizada em SVG na posição dos botões */}
          <div className="contact-hero-arrow-wrapper">
            <button
              type="button"
              className="scroll-down-arrow-btn"
              onClick={handleScrollDown}
              aria-label={t.contact.scrollAria}
              title={t.contact.scrollAria}
            >
              <svg width="22" height="18" viewBox="0 0 24 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.5 4.8C2.5 4.8 1.9 6 2.5 6.9L10.8 17.5C11.3 18.2 12.7 18.2 13.2 17.5L21.5 6.9C22.1 6 21.5 4.8 20.5 4.8H3.5Z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="contact-content-section">
        <div className="container contact-grid-layout">
          {/* Coluna Esquerda: Informações e Etapas */}
          <div className="contact-info-panel">
            <div className="contact-cards-stack">
              <div className="info-card">
                <div className="info-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <h4>{t.contact.emailTitle}</h4>
                  <a href={`mailto:${company.email}`} className="info-card-link">
                    {company.email}
                  </a>
                  <span className="info-card-sub">{t.contact.emailSub}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4>{t.contact.phoneTitle}</h4>
                  <p className="info-card-link">{company.phone}</p>
                  <span className="info-card-sub">{company.workingHours}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <div>
                  <h4>{t.contact.coverageTitle}</h4>
                  <p className="info-card-link">{company.location}</p>
                  <span className="info-card-sub">{company.locationSub}</span>
                </div>
              </div>
            </div>

            {/* Fluxo de Atendimento */}
            <div className="workflow-box">
              <h4>{t.contact.workflowTitle}</h4>
              <ol className="workflow-steps">
                {t.contact.workflowSteps.map((step, index) => (
                  <li key={index}>
                    <strong>{step.strong}</strong> {step.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Coluna Direita: Formulário */}
          <div className="contact-form-panel">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
