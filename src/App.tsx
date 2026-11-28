import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { languageNames, translations, type Language } from './i18n/translations';
import { experiences, portfolio, projects, services, text } from './data/portfolio';

const languages = Object.keys(languageNames) as Language[];

function useLanguage() {
  const { lang } = useParams();
  const stored = localStorage.getItem('portfolio-language') as Language | null;
  const current: Language = languages.includes(lang as Language) ? (lang as Language) : (stored && languages.includes(stored) ? stored : 'it');
  useEffect(() => {
    localStorage.setItem('portfolio-language', current);
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
  }, [current]);
  return current;
}

function LanguageLayout() {
  const lang = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const t = (key: string) => translations[lang][key] || key;
  const [menuOpen, setMenuOpen] = useState(false);

  const changeLanguage = (next: Language) => {
    const parts = location.pathname.split('/').filter(Boolean);
    parts[0] = next;
    navigate(`/${parts.join('/')}`);
  };

  const closeMenu = () => setMenuOpen(false);
  const goToSection = (sectionId: string) => {
    closeMenu();
    if (location.pathname !== `/${lang}`) {
      navigate(`/${lang}`);
      window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView(), 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView();
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{lang === 'it' ? 'Vai al contenuto' : 'Skip to content'}</a>
      <header className="site-header">
        <Link className="brand" to={`/${lang}`} aria-label={portfolio.name} onClick={closeMenu}>
          <span>TEK</span>
        </Link>
        <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          <span /><span />
          <span className="sr-only">Menu</span>
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label={t('language')}>
          <Link to={`/${lang}`} onClick={closeMenu}>{t('home')}</Link>
          <a href={`#${lang}-profile`} onClick={(event) => { event.preventDefault(); goToSection('profile'); }}>{t('profile')}</a>
          <Link to={`/${lang}/projects`} onClick={closeMenu}>{t('projects')}</Link>
          <a href={`#${lang}-services`} onClick={(event) => { event.preventDefault(); goToSection('services'); }}>{t('services')}</a>
          <a href={`#${lang}-contact`} onClick={(event) => { event.preventDefault(); goToSection('contact'); }}>{t('contact')}</a>
        </nav>
        <label className="language-select">
          <span>{t('language')}</span>
          <select value={lang} onChange={(event) => changeLanguage(event.target.value as Language)} aria-label={t('language')}>
            {languages.map((item) => <option key={item} value={item}>{languageNames[item]}</option>)}
          </select>
        </label>
      </header>

      <main id="main-content">
        <Routes>
          <Route index element={<Home lang={lang} />} />
          <Route path="projects" element={<ProjectsPage lang={lang} />} />
          <Route path="projects/:projectId" element={<ProjectPage lang={lang} />} />
          <Route path="*" element={<Navigate to={`/${lang}`} replace />} />
        </Routes>
      </main>
      <footer>
        <p>© {new Date().getFullYear()} {portfolio.name}</p>
        <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
      </footer>
    </div>
  );
}

function CvButtons({ lang }: { lang: Language }) {
  const t = (key: string) => translations[lang][key];
  const cvPath = portfolio.cv[lang] || portfolio.cv.it;
  const cv = cvPath ? import.meta.env.BASE_URL + cvPath.replace(/^\/+/, '') : undefined;
  if (!cv) return null;
  const italianFallback = lang !== 'it' && !portfolio.cv[lang];
  return (
    <div className="cv-actions">
      <a className="button button-primary" href={cv} target="_blank" rel="noreferrer">{t('cvOpen')}</a>
      <a className="button button-secondary" href={cv} download>{t('cvDownload')}</a>
      {italianFallback && <p className="fallback-note">{t('cvItalianFallback')}</p>}
    </div>
  );
}

function Home({ lang }: { lang: Language }) {
  const t = (key: string) => translations[lang][key];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{portfolio.location}</p>
          <h1>{portfolio.name}</h1>
          <p className="role">{portfolio.role}</p>
          <p className="intro">{text(portfolio.presentation, lang)}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to={`/${lang}/projects`}>{t('discover')}</Link>
            <CvButtons lang={lang} />
          </div>
        </div>
        {portfolio.portrait && (
          <figure className="portrait">
            <img src={import.meta.env.BASE_URL + portfolio.portrait.replace(/^\/+/, '')} alt={portfolio.name} />
          </figure>
        )}
      </section>

      <section className="section" id="profile">
        <p className="eyebrow">{t('profileEyebrow')}</p>
        <div className="section-heading">
          <h2>{t('presentation')}</h2>
        </div>
        <div className="profile-grid">
          <p>{text(portfolio.presentation, lang)}</p>
          <div>
            <h3>{t('experience')}</h3>
            <div className="timeline">
              {experiences.map((item) => (
                <article key={`${item.period}-${item.organization}`}>
                  <span className="period">{item.period}</span>
                  <h4>{text(item.role, lang)}</h4>
                  <p className="organization">{item.organization}</p>
                  {item.details.map((detail, index) => <p key={index}>{text(detail, lang)}</p>)}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <p className="eyebrow">{t('servicesEyebrow')}</p>
        <div className="section-heading"><h2>{t('services')}</h2></div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article key={index}>
              <span className="number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{text(service.title, lang)}</h3>
              <p>{text(service.description, lang)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <p className="eyebrow">{t('contactEyebrow')}</p>
        <div className="contact-grid">
          <h2>{t('contact')}</h2>
          <div>
            <p>{t('contactText')}</p>
            {portfolio.email && <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>}
            {portfolio.phone && <a href={`tel:${portfolio.phone.replace(/\s/g, '')}`}>{portfolio.phone}</a>}
            {portfolio.location && <p>{portfolio.location}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectsPage({ lang }: { lang: Language }) {
  const t = (key: string) => translations[lang][key];
  return (
    <section className="section projects-page">
      <p className="eyebrow">{t('projectsEyebrow')}</p>
      <div className="section-heading"><h1>{t('projects')}</h1></div>
      <div className="project-grid">
        {projects.map((project) => (
          <Link className="project-card" key={project.id} to={`/${lang}/projects/${project.id}`}>
            <div className="project-visual">
              {project.image ? <img src={import.meta.env.BASE_URL + project.image.replace(/^\/+/, '')} alt="" /> : <span>{text(project.location, lang) || 'TEK'}</span>}
            </div>
            <div className="project-card-body">
              {project.demo && <p className="demo-label">{t('demoLabel')}</p>}
              <h2>{text(project.title, lang)}</h2>
              {project.location && <p>{text(project.location, lang)}</p>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProjectPage({ lang }: { lang: Language }) {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);
  const t = (key: string) => translations[lang][key];
  if (!project) return <Navigate to={`/${lang}/projects`} replace />;
  return (
    <article className="project-detail">
      <Link className="back-link" to={`/${lang}/projects`}>← {t('backProjects')}</Link>
      <header>
        {project.demo && <p className="demo-label">{t('demoLabel')}</p>}
        <p className="eyebrow">{text(project.location, lang)}</p>
        <h1>{text(project.title, lang)}</h1>
      </header>
      <div className="project-detail-grid">
        <div>
          <h2>{t('overview')}</h2>
          <p>{text(project.description, lang)}</p>
          {lang !== 'it' && project.description && !project.description[lang] && <p className="fallback-note">{t('contentFallback')}</p>}
          {project.activities.length > 0 && (
            <>
              <h2>{t('activities')}</h2>
              <ul>{project.activities.map((activity, index) => (
                <li key={index}>
                  {text(activity, lang)}
                  {lang !== 'it' && !activity[lang] && <span className="fallback-note"> — {t('contentFallback')}</span>}
                </li>
              ))}</ul>
            </>
          )}
          {project.steps && project.steps.length > 0 && (
            <>
              <h2>{t('steps')}</h2>
              <ol>{project.steps.map((step, index) => <li key={index}>{text(step, lang)}</li>)}</ol>
            </>
          )}
        </div>
        <aside>
          {project.image && <img src={import.meta.env.BASE_URL + project.image.replace(/^\/+/, '')} alt="" />}
          {project.links && project.links.length > 0 && (
            <>
              <h2>{t('links')}</h2>
              {project.links.map((link, index) => (
                <a className="button button-secondary" href={link.url} target="_blank" rel="noreferrer" key={index}>
                  {link.label === 'Apri il progetto' ? t('openProject') : link.label}
                </a>
              ))}
            </>
          )}
        </aside>
      </div>
    </article>
  );
}

export default function App() {
  const stored = localStorage.getItem('portfolio-language') as Language | null;
  const initial = stored && languages.includes(stored) ? stored : 'it';
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${initial}`} replace />} />
      <Route path="/:lang/*" element={<LanguageLayout />} />
      <Route path="*" element={<Navigate to={`/${initial}`} replace />} />
    </Routes>
  );
}
