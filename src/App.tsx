import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { languageNames, translations, type Language } from './i18n/translations';
import { experiences, portfolio, projects, text } from './data/portfolio';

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
  const isHome = location.pathname === `/${lang}`;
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
          <span className="brand-mark">TE</span>
          <span className="brand-name">{portfolio.name}</span>
        </Link>
        <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          <span /><span />
          <span className="sr-only">Menu</span>
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label={lang === 'it' ? 'Navigazione principale' : 'Main navigation'}>
          <Link className={isHome ? 'nav-active' : undefined} aria-current={isHome ? 'page' : undefined} to={`/${lang}`} onClick={closeMenu}>{t('home')}</Link>
          <a href={`#${lang}-profile`} onClick={(event) => { event.preventDefault(); goToSection('profile'); }}>{t('profile')}</a>
          <a href={`#${lang}-experience`} onClick={(event) => { event.preventDefault(); goToSection('experience'); }}>{t('experience')}</a>
          {isHome ? (
            <a href={`#${lang}-projects`} onClick={(event) => { event.preventDefault(); goToSection('projects'); }}>{t('projects')}</a>
          ) : (
            <Link className={location.pathname.startsWith(`/${lang}/projects`) ? 'nav-active' : undefined} aria-current={location.pathname.startsWith(`/${lang}/projects`) ? 'page' : undefined} to={`/${lang}/projects`} onClick={closeMenu}>{t('projects')}</Link>
          )}
          <a href={`#${lang}-contact`} onClick={(event) => { event.preventDefault(); goToSection('contact'); }}>{t('contact')}</a>
        </nav>
        <label className="language-select">
          <span>{t('language')}</span>
          <select value={lang} onChange={(event) => changeLanguage(event.target.value as Language)} aria-label={t('language')}>
            {languages.map((item) => <option key={item} value={item}>{languageNames[item]}</option>)}
          </select>
        </label>
        {(portfolio.cv[lang] || portfolio.cv.it) && (
          <a
            className="header-cv"
            href={import.meta.env.BASE_URL + (portfolio.cv[lang] || portfolio.cv.it)!.replace(/^\/+/, '')}
            download
          >
            <span aria-hidden="true">↓</span>{t('cvDownload')}
          </a>
        )}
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

function ProjectCards({ lang }: { lang: Language }) {
  const t = (key: string) => translations[lang][key];
  return (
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
  );
}

function Home({ lang }: { lang: Language }) {
  const t = (key: string) => translations[lang][key];
  const nameParts = portfolio.name.trim().split(/\s+/);
  const highlightedPartCount = Math.min(2, nameParts.length);
  const highlightedName = nameParts.slice(-highlightedPartCount).join(' ');
  const firstName = nameParts.slice(0, -highlightedPartCount).join(' ');
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1><span>{firstName}</span> <span className="name-highlight">{highlightedName}</span></h1>
          <p className="role">{portfolio.role}</p>
          <div className="hero-summary">
            <div className="intro-copy">
              <p className="intro">{text(portfolio.presentation, lang)}</p>
              {portfolio.location && <p className="hero-location"><span aria-hidden="true">⌖</span>{portfolio.location}</p>}
            </div>
            {portfolio.portrait && (
              <figure className="portrait">
                <img src={import.meta.env.BASE_URL + portfolio.portrait.replace(/^\/+/, '')} alt={portfolio.name} />
              </figure>
            )}
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" to={`/${lang}/projects`}>{t('discover')}</Link>
            <CvButtons lang={lang} />
          </div>
        </div>
        <div
          className="hero-visual"
          aria-hidden="true"
          style={{
            backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-edificio-ftth.jpg")`,
          }}
        >
          <svg className="hero-technical" viewBox="0 0 760 520" role="presentation" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="hero-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M36 0H0V36" fill="none" stroke="#74e8d0" strokeOpacity=".15" strokeWidth="1" />
              </pattern>
              <filter id="fiber-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
            <path d="M370 28h390v432H370z" fill="url(#hero-grid)" opacity=".72" />
            <g fill="none" stroke="#a7e4d7" strokeOpacity=".55" strokeWidth="1.2">
              <path d="M622 24v250m-64-205h135m-116 0 103-61 80 20m-143 22h143m-159 21 175-29m-158 45 158-45" />
              <path d="M402 86v337m-35-250h355M398 418h350" strokeDasharray="5 8" />
              <path d="M431 123h282M431 177h282M431 231h282M485 69v326M585 69v326M685 69v326" strokeOpacity=".24" />
            </g>
            <g className="fiber-lines" fill="none" stroke="#20e6c1" strokeLinecap="round" strokeWidth="2">
              <path d="M178 530c68-95 119-116 205-115s126-28 185-82" />
              <path d="M250 530c49-80 95-99 154-112s107-3 163-47" />
              <path d="M324 530c31-60 54-84 101-96s88 6 127-39" />
              <path d="M399 530c19-48 38-71 76-83s67-8 92-41" />
              <path d="M468 530c10-38 27-58 52-70s42-13 59-34" />
              <path d="M383 415c-22-29-30-55-23-85m100 3c19-23 27-47 23-76m68-7c-4-25 2-47 19-67" strokeOpacity=".65" />
            </g>
            <g className="fiber-points" fill="#8affeb">
              <circle cx="360" cy="330" r="4" />
              <circle cx="483" cy="333" r="4" />
              <circle cx="551" cy="250" r="4" />
              <circle cx="570" cy="342" r="4" />
              <circle cx="620" cy="247" r="4" />
            </g>
            <g fill="#4ef8d5" filter="url(#fiber-glow)" opacity=".7">
              <circle cx="360" cy="330" r="7" />
              <circle cx="483" cy="333" r="7" />
              <circle cx="551" cy="250" r="7" />
              <circle cx="570" cy="342" r="7" />
              <circle cx="620" cy="247" r="7" />
            </g>
          </svg>
        </div>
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
            <div className="timeline" id="experience">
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

      <section className="section projects-home" id="projects">
        <p className="eyebrow">{t('projectsEyebrow')}</p>
        <div className="section-heading"><h2>{t('projects')}</h2></div>
        <ProjectCards lang={lang} />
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
      <ProjectCards lang={lang} />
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
