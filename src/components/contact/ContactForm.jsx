import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../../i18n/LanguageContext';
import './ContactForm.css';

export default function ContactForm() {
  const { t, company } = useLanguage();
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    detalhes: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: false,
    errorMessage: ''
  });

  const currentServiceName =
    t.contactForm.serviceOptions[selectedServiceIndex] || t.contactForm.serviceOptions[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (e) => {
    setSelectedServiceIndex(Number(e.target.value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: false, errorMessage: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_qslvgpy';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_a71wf8o';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'huJ1IcqE2Bk8dwzF9';

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error('CONFIG_ERROR');
      }

      const templateParams = {
        from_name: formData.nome,
        from_email: formData.email,
        phone: formData.telefone,
        service: currentServiceName,
        message: formData.detalhes,
        to_email: company.email,
        reply_to: formData.email,
        name: formData.nome,
        email: formData.email
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus({
        submitting: false,
        submitted: true,
        error: false,
        errorMessage: ''
      });
    } catch (err) {
      console.error('Erro ao enviar e-mail via EmailJS:', err);
      const isConfigErr = err?.message === 'CONFIG_ERROR';
      setStatus({
        submitting: false,
        submitted: false,
        error: true,
        errorMessage: isConfigErr ? t.contactForm.errorConfigMsg : t.contactForm.errorGenericMsg
      });
    }
  };

  const getWhatsAppQuickLink = () => {
    const text = encodeURIComponent(
      `${t.contactForm.waGreeting}\n\n` +
        `${t.contactForm.waIntro}\n` +
        `• ${t.contactForm.waService}: ${currentServiceName}\n` +
        `• ${t.contactForm.waName}: ${formData.nome}\n` +
        `• ${t.contactForm.waEmail}: ${formData.email}\n` +
        `• ${t.contactForm.waPhone}: ${formData.telefone}\n` +
        `• ${t.contactForm.waDetails}: ${formData.detalhes || t.contactForm.waToDiscuss}`
    );
    return `https://wa.me/5516988779241?text=${text}`;
  };

  return (
    <div className="contact-form-container">
      {status.submitted ? (
        <div className="form-success-card fade-in">
          <div className="success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" stroke="#25D366" />
              <path d="M8 12l3 3 5-5" stroke="#25D366" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3>{t.contactForm.successTitle}</h3>
          <p>
            {t.contactForm.successTextPart1}
            <strong>{company.email}</strong>
            {t.contactForm.successTextPart2}
          </p>

          <div className="form-success-actions">
            <a
              href={getWhatsAppQuickLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp-success"
            >
              {t.contactForm.whatsappSpeedBtn}
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFormData({
                  nome: '',
                  email: '',
                  telefone: '',
                  detalhes: ''
                });
                setSelectedServiceIndex(0);
                setStatus({ submitting: false, submitted: false, error: false, errorMessage: '' });
              }}
            >
              {t.contactForm.sendAnotherBtn}
            </button>
          </div>
        </div>
      ) : (
        <form className="budget-form" onSubmit={handleSubmit}>
          {status.error && (
            <div className="form-error-alert fade-in">
              <p>{status.errorMessage}</p>
              <div className="error-actions">
                <a
                  href={getWhatsAppQuickLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {t.contactForm.sendWhatsappNowBtn}
                </a>
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="nome">{t.contactForm.nameLabel}</label>
            <input
              type="text"
              id="nome"
              name="nome"
              required
              placeholder={t.contactForm.namePlaceholder}
              value={formData.nome}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">{t.contactForm.emailLabel}</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder={t.contactForm.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="telefone">{t.contactForm.phoneLabel}</label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                required
                placeholder={t.contactForm.phonePlaceholder}
                value={formData.telefone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="servico">{t.contactForm.serviceLabel}</label>
            <select
              id="servico"
              name="servico"
              value={selectedServiceIndex}
              onChange={handleServiceChange}
            >
              {t.contactForm.serviceOptions.map((optionLabel, idx) => (
                <option key={idx} value={idx}>
                  {optionLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="detalhes">{t.contactForm.detailsLabel}</label>
            <textarea
              id="detalhes"
              name="detalhes"
              rows="4"
              required
              placeholder={t.contactForm.detailsPlaceholder}
              value={formData.detalhes}
              onChange={handleChange}
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-submit-form"
            disabled={status.submitting}
          >
            {status.submitting ? t.contactForm.submittingBtn : t.contactForm.submitBtn}
          </button>
        </form>
      )}
    </div>
  );
}
