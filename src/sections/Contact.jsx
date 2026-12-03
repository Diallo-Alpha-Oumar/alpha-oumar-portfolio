import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { personal } from '../data/personal';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  website: '',
};

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [copied, setCopied] = useState(false);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'name') return trimmed.length >= 2;
    if (field === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (field === 'message') return trimmed.length >= 10;
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name] && validateField(name, value)) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = personal.socials.email;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Protection anti-spam honeypot
    if (formData.website.trim() !== '') {
      return;
    }

    const nextErrors = {
      name: !validateField('name', formData.name),
      email: !validateField('email', formData.email),
      message: !validateField('message', formData.message),
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus({
        type: 'error',
        message: 'Merci de corriger les champs indiqués ci-dessus.',
      });
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    const subject = encodeURIComponent(`Contact portfolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:${personal.contact.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      message: `Ouverture de votre client mail pour finaliser l'envoi vers ${personal.contact.email}.`,
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="05. Contact"
          title="Discutons de votre projet"
          subtitle={personal.contact.responseTime}
        />

        <div className="contact-grid">
          <Reveal className="contact-info">
            <div className="contact-info-item">
              <span className="icon-box">
                <Mail size={19} />
              </span>
              <div>
                <h4>Email</h4>
                <div className="contact-email-row">
                  <a href={personal.socials.email}>{personal.contact.email}</a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copier l'adresse email"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copié' : 'Copier'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="icon-box">
                <Phone size={19} />
              </span>
              <div>
                <h4>Téléphone</h4>
                <a href={`tel:${personal.contact.phone.replace(/\s+/g, '')}`}>
                  {personal.contact.phone}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="icon-box">
                <MapPin size={19} />
              </span>
              <div>
                <h4>Localisation</h4>
                <p>{personal.contact.location}</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="icon-box">
                <Clock size={19} />
              </span>
              <div>
                <h4>Disponibilité</h4>
                <p>{personal.contact.availability}</p>
              </div>
            </div>

            <div className="contact-socials">
              {personal.socials.github && (
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GithubIcon size={19} />
                </a>
              )}
              {personal.socials.linkedin && (
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={19} />
                </a>
              )}
              <a href={personal.socials.email} aria-label="Envoyer un email">
                <Mail size={19} />
              </a>
            </div>
          </Reveal>

          <Reveal as="form" className="contact-form" delay={0.1} onSubmit={handleSubmit} noValidate>
            <p className="form-notice">
              Ce formulaire prépare un message directement dans votre client de messagerie (aucun
              envoi serveur simulé).
            </p>

            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="honeypot-field"
              aria-hidden="true"
            />

            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <input
                type="text"
                id="name"
                name="name"
                placeholder=" "
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="name">Votre nom</label>
              <span className="form-error">Merci d’indiquer votre nom (min. 2 caractères).</span>
            </div>

            <div className={`form-group ${errors.email ? 'error' : ''}`}>
              <input
                type="email"
                id="email"
                name="email"
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Votre email</label>
              <span className="form-error">Merci d’indiquer un email valide.</span>
            </div>

            <div className={`form-group ${errors.message ? 'error' : ''}`}>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder=" "
                value={formData.message}
                onChange={handleChange}
                required
              />
              <label htmlFor="message">Votre message</label>
              <span className="form-error">Merci de décrire votre projet (min. 10 caractères).</span>
            </div>

            <Button type="submit" variant="primary" className="form-submit">
              <span>Ouvrir dans ma messagerie</span>
              <Send size={16} />
            </Button>

            {status.message && (
              <p className={`form-status ${status.type === 'error' ? 'error' : ''}`} role="status">
                {status.message}
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
