import React, { useEffect, useState } from 'react'
import './styles.css'
import riderPhoto from '../img/rider.jpg'
import capMundoInicio from '../img/LIM_1.png'
import capStock from '../img/shopping-ropa.png'
import capSport from '../img/Captura de pantalla 2025-10-06 132508.png'
import capCatalogo from '../img/captura-catalogo.png'
import capSimef from '../img/img_2023.jpeg'
import capHilos from '../img/inicio_hilos.png'
import capParking from '../img/captura_estacionamiento.png'
import javaLogo from '../img/tk.png'
import htmlLogo from '../img/htt.png'
import cssLogo from '../img/cs.png'
import javascriptLogo from '../img/js.png'
import gitLogo from '../img/gitt.png'
import githubLogo from '../img/github.png'
import pythonLogo from '../img/py.png'
import reactLogo from '../img/react.png'
import databaseLogo from '../img/db.png'
import bootstrapLogo from '../img/boostrap.jfif'

const cvUrl = 'https://drive.google.com/file/d/19qPFqmzkky8-eCKnoIogg9KpHGRautDI/view?usp=drive_link'
const cvPreviewUrl = 'https://drive.google.com/file/d/19qPFqmzkky8-eCKnoIogg9KpHGRautDI/preview'
const githubUrl = 'https://github.com/ridermanriquecueto'
const linkedInUrl = 'https://linkedin.com/in/rider-manrique/'

const projects = [
  {
    number: '09',
    type: 'No Country · Proyecto colaborativo · Scrum',
    title: 'RepuSense – Radar de reputación y prospección inteligente con IA',
    description: 'Plataforma para buscar negocios, analizar su reputación online mediante inteligencia artificial y detectar oportunidades comerciales. Desarrollado en equipo bajo metodología Scrum. Mi rol fue Full Stack Developer (Frontend y Backend), con especial interés en seguir creciendo profesionalmente en desarrollo backend.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Python', 'Gemini AI'],
    live: 'https://s10-26-equipo7.onrender.com/',
    liveLabel: 'Ver aplicación',
    demoLink: 'https://www.youtube.com/watch?v=lUOLQnGBxfI',
    demoLabel: 'Ver demostración',
    featured: true,
    highlighted: true,
  },
  {
    number: '01',
    type: 'Plataforma web · Proyecto colaborativo',
    title: 'TalentCircle',
    description: 'Plataforma web orientada al monitoreo de comunidades tecnológicas, centralización de métricas de rendimiento y generación de borradores de contenido mediante inteligencia artificial con Gemini API.',
    technologies: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Gemini API'],
    link: 'https://github.com/ridermanriquecueto/S04-26-Equipo-22-Web-App-Development',
  },
  {
    number: '02',
    type: 'E-commerce + Dashboard',
    title: 'Mundo Limpieza 526',
    description: 'Catálogo dinámico, stock en tiempo real, pedidos y panel de administración para una distribuidora.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'WhatsApp API'],
    link: 'https://github.com/ridermanriquecueto/tienda-limpieza.git',
    live: 'https://mundolimpieza526.pythonanywhere.com/',
    image: capMundoInicio,
  },
  {
    number: '03',
    type: 'Gestión + Auditoría',
    title: 'Stock & Auditoría',
    description: 'Panel de inventario con monitoreo de IP, seguimiento de movimientos y registros de auditoría.',
    technologies: ['Python', 'Flask', 'SQLite', 'Bootstrap'],
    link: 'https://github.com/ridermanriquecueto/shopping-ropa.git',
    live: 'https://tinyurl.com/indumentaria-popys',
    image: capStock,
  },
  {
    number: '04',
    type: 'E-commerce',
    title: 'SportRyder',
    description: 'Carrito, catálogo, gestión de productos y proceso de compra en una interfaz responsive.',
    technologies: ['Java', 'Spring Boot', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/ridermanriquecueto/lenceria-online.git',
    image: capSport,
  },
  {
    number: '05',
    type: 'E-commerce',
    title: 'Tienda de Ropa',
    description: 'Aplicación Django para administrar y vender productos de indumentaria.',
    technologies: ['Python', 'Django', 'Bootstrap', 'SQLite'],
    link: 'https://github.com/ridermanriquecueto/fashion-store.git',
    image: capCatalogo,
  },
  {
    number: '06',
    type: 'Sistema académico',
    title: 'SIMEF',
    description: 'Gestión de inscripciones a materias y exámenes finales de un instituto.',
    technologies: ['Django', 'MySQL', 'JavaScript', 'Bootstrap'],
    link: 'https://github.com/ridermanriquecueto/Instituto_210',
    image: capSimef,
  },
  {
    number: '07',
    type: 'E-commerce',
    title: 'Casa de Hilos',
    description: 'Catálogo y carrito para la venta online de hilos y repuestos.',
    technologies: ['Python', 'Django', 'HTML', 'CSS'],
    image: capHilos,
  },
  {
    number: '08',
    type: 'Aplicación de gestión',
    title: 'Estacionamiento',
    description: 'Gestión de reservas y control de espacios con interfaz responsive.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: capParking,
  },
]

const skillGroups = [
  {
    label: 'Backend',
    description: 'Aplicaciones, servicios y lógica de negocio.',
    items: ['Java', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'JWT', 'APIs REST'],
  },
  {
    label: 'Bases de datos',
    description: 'Persistencia y modelado de información.',
    items: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    label: 'Desarrollo complementario',
    description: 'Tecnologías adicionales para desarrollo de aplicaciones.',
    items: ['Python', 'Django', 'Flask', 'React', 'JavaScript'],
  },
  {
    label: 'Herramientas',
    description: 'Flujo de trabajo, calidad y despliegue.',
    items: ['Git', 'GitHub', 'Docker', 'Render', 'Postman', 'Maven', 'Jira'],
  },
]

const techLogos = {
  'Java 21': javaLogo,
  Java: javaLogo,
  Python: pythonLogo,
  React: reactLogo,
  HTML5: htmlLogo,
  HTML: htmlLogo,
  CSS3: cssLogo,
  CSS: cssLogo,
  JavaScript: javascriptLogo,
  Git: gitLogo,
  GitHub: githubLogo,
  PostgreSQL: databaseLogo,
  MySQL: databaseLogo,
  SQLite: databaseLogo,
  Bootstrap: bootstrapLogo,
}

const certificationGroups = [
  {
    title: 'Backend & Servidores',
    items: [
      { title: 'Back-End / Java', institution: 'Ministerio de Educación GCBA', year: '2025', link: 'https://buenosaires.gob.ar/educacion' },
      { title: 'Back-End / Node JS', institution: 'Ministerio de Educación GCBA', year: '2025', link: 'https://buenosaires.gob.ar/educacion' },
      { title: 'Curso Profesional de Backend & Java', institution: 'Código Facilito', year: '2023', link: 'https://codigofacilito.com/certificates/sYNrOxTbyTzFl83p9skpGFcsPbGqVhVyqB2uKGE' },
      { title: 'Curso Profesional de Python & Django + S3', institution: 'Código Facilito', year: '2023', link: 'https://codigofacilito.com/certificates/9bec3a7c-94b3-43df-b014-9bf91c9b5ba5' },
      { title: 'Curso profesional de Go', institution: 'Código Facilito', year: '2023', link: 'https://codigofacilito.com/' },
    ],
  },
  {
    title: 'Frontend & Interfaces',
    items: [
      { title: 'React JS', institution: 'Ministerio de Educación GCBA', year: '2026', link: 'https://buenosaires.gob.ar/educacion' },
      { title: 'Front-End JS', institution: 'Ministerio de Educación GCBA', year: '2024', link: 'https://buenosaires.gob.ar/educacion' },
      { title: 'Curso Profesional de React & Firebase', institution: 'Código Facilito', link: 'https://codigofacilito.com/' },
      { title: 'Curso Profesional de Angular', institution: 'Código Facilito', year: '2023', link: 'https://codigofacilito.com/certificates/5bbf0e13-fd8a-4e13-b617-bb48d4e6ae70' },
      { title: 'Desarrollo Web Front End', institution: 'EIDOS Global & Accenture', year: '2023', link: 'https://www.eidosglobal.org/' },
    ],
  },
  {
    title: 'Bases de Datos, DevOps & Arquitectura',
    items: [
      { title: 'Curso Profesional de Base de Datos', institution: 'Código Facilito', year: '2022', link: 'https://codigofacilito.com/certificates/8eecc9a0-1bbf-4e83-9776-87f3fab52c58' },
      { title: 'Curso Profesional de Deploy en Servidores', institution: 'Código Facilito', year: '2023', link: 'https://codigofacilito.com/certificates/28a4f8f5-5da1-4a7f-9d0f-522b0d9e615e' },
      { title: 'Curso de Git y GitHub', institution: 'ADEMÁS', year: '2023', link: 'https://www.ademass.com/' },
      { title: 'Curso de GraphQL & POO', institution: 'Código Facilito', link: 'https://codigofacilito.com/' },
    ],
  },
]

const featuredProjects = [
  {
    number: '01',
    label: 'TalentCircle · Gestión de comunidades tecnológicas',
    title: <>TalentCircle:<br /><span>análisis de comunidades.</span></>,
    description: 'Plataforma web orientada al monitoreo de comunidades tecnológicas, centralización de métricas de rendimiento y generación de borradores de contenido mediante inteligencia artificial con Gemini API.',
    details: 'Participé en el desarrollo bajo metodología Scrum, combinando tareas de Project Management y Backend Development. Colaboré en la organización del trabajo del equipo y en el desarrollo de servicios e integración de tecnologías.',
    technologies: ['Java', 'Spring Boot', 'REST API', 'PostgreSQL', 'Gemini API'],
    metrics: [['IA', 'Gemini API'], ['API', 'servicios REST'], ['SCRUM', 'trabajo en equipo']],
    link: 'https://github.com/ridermanriquecueto/S04-26-Equipo-22-Web-App-Development',
    linkLabel: 'GitHub',
  },
  {
    number: '02',
    label: 'CAPACIA · Análisis para Data Centers',
    title: <>CAPACIA:<br /><span>análisis para Data Centers.</span></>,
    description: 'Aplicación orientada al sector de Data Centers que integra información de la industria, herramientas de estimación y análisis comparativo de madurez.',
    details: [
      'Participé como Backend Developer, trabajando con Java, Spring Boot y PostgreSQL.',
      'Desarrollé servicios REST, lógica de negocio y funcionalidades para generar reportes institucionales en PDF.',
      'Colaboré en la configuración y despliegue del backend en Render, incluyendo variables de entorno y conexión con la base de datos.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'Render', 'Generación de PDF'],
    metrics: [['PDF', 'reportes institucionales'], ['API', 'servicios REST'], ['DEPLOY', 'Render']],
    link: 'https://github.com/No-Country-simulation/S06-26-NC-EQUIPO--72',
    linkLabel: 'GitHub',
    live: 'https://lnkd.in/d84X2xpR',
    liveLabel: 'Ver MVP',
  },
  {
    number: '03',
    label: 'App BiT · Business Intelligence y GovTech',
    title: <>App BiT:<br /><span>análisis de datos públicos.</span></>,
    description: 'Aplicación GovTech orientada al análisis de infraestructura, procesamiento de datos públicos y generación de reportes institucionales para facilitar la interpretación de información.',
    details: [
      'Participé como Backend Developer en el equipo de desarrollo de la simulación No Country S06-26-Equipo 72.',
      'Trabajé en la integración y procesamiento de datasets públicos, desarrollo de endpoints y lógica de backend.',
      'Colaboré con Backend, Frontend, QA y Project Management utilizando metodología Scrum.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'Integración de datos', 'Business Intelligence'],
    metrics: [['DATA', 'datasets públicos'], ['API', 'servicios REST'], ['BI', 'análisis de datos']],
    link: 'https://github.com/No-Country-simulation/S06-26-NC-EQUIPO--72',
    linkLabel: 'GitHub',
    live: 'https://www.youtube.com/watch?v=6J1Fv5hbul0',
    liveLabel: 'Video',
    team: 'https://companies.nocountry.tech/simulation/team/cmq1z3ova00afi20156b11b0s',
  },
]

const navItems = [
  ['Inicio', 'inicio'],
  ['Proyectos', 'proyectos'],
  ['Tecnologías', 'skills'],
  ['Sobre mí', 'sobre-mi'],
  ['Educación', 'formacion'],
  ['Contacto', 'contacto'],
]

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

function SocialIcon({ type }) {
  const paths = {
    github: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.15-.02-2.08-3.2.7-3.88-1.54-3.88-1.54-.52-1.32-1.28-1.67-1.28-1.67-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.72-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.45.11-3.02 0 0 .97-.31 3.18 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.64 1.57.24 2.73.12 3.02.74.8 1.18 1.82 1.18 3.07 0 4.41-2.69 5.38-5.25 5.66.41.36.77 1.07.77 2.16 0 1.56-.01 2.81-.01 3.19 0 .3.2.66.79.55C20.71 21.39 24 17.08 24 12c0-6.35-5.15-11.5-12-11.5z',
    linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V8.99h3.56v11.46zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[type]} fill="currentColor" />
    </svg>
  )
}

function TechBadge({ name }) {
  const logo = techLogos[name]
  const monogram = name.split(/[\s.]/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

  return (
    <span className="tech-badge">
      <span className="tech-icon" aria-hidden="true">
        {logo ? <img src={logo} alt="" loading="lazy" /> : monogram}
      </span>
      <span>{name}</span>
    </span>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.highlighted ? ' project-card-highlighted' : ''}`}>
      <div className="project-visual">
        {project.image
          ? <img src={project.image} alt={`Captura de ${project.title}`} loading="lazy" />
          : (
            <div className="project-code">
              <span>{project.number} / {project.featured ? 'FEATURED' : 'PROJECT'}</span>
              <strong>{project.title.split(' – ')[0]}</strong>
              <small>software.solution()</small>
            </div>
          )}
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span>{project.type}</span>
          <span className="project-index">{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags" aria-label="Tecnologías">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-links">
          {project.live && (
            <a className="button button-small button-primary" href={project.live} target="_blank" rel="noopener noreferrer">
              {project.liveLabel || 'Demo'} <Arrow />
            </a>
          )}
          {project.demoLink && (
            <a className="button button-small button-ghost" href={project.demoLink} target="_blank" rel="noopener noreferrer">
              {project.demoLabel || 'Ver demostración'} <Arrow />
            </a>
          )}
          {project.link && (
            <a className="button button-small button-ghost" href={project.link} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function FeaturedProject({ project }) {
  return (
    <article className="featured-project">
      <div className="featured-project-copy">
        <div className="featured-project-meta">
          <span>{project.number}</span>
          <span>{project.label}</span>
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        {Array.isArray(project.details)
          ? (
            <ul className="featured-details">
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          )
          : <p>{project.details}</p>}
        <div className="featured-actions">
          {project.live && (
            <a className="button button-primary" href={project.live} target="_blank" rel="noopener noreferrer">
              {project.liveLabel} <Arrow />
            </a>
          )}
          <a className="button button-ghost" href={project.link} target="_blank" rel="noopener noreferrer">
            {project.linkLabel} <Arrow />
          </a>
          {project.team && (
            <a className="button button-ghost" href={project.team} target="_blank" rel="noopener noreferrer">
              Ver equipo <Arrow />
            </a>
          )}
        </div>
      </div>
      <div className="featured-panel">
        <span className="featured-label">case_study / {project.label.split(' ')[0].toLowerCase()}</span>
        <div className="pipeline">
          {project.technologies.map((technology, index) => (
            <React.Fragment key={technology}>
              {index > 0 && <i aria-hidden="true">→</i>}
              <span>{technology}</span>
            </React.Fragment>
          ))}
        </div>
        <div className="featured-metrics">
          {project.metrics.map(([value, label]) => (
            <div key={value}><strong>{value}</strong><small>{label}</small></div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolio-theme') || 'dark')

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const revealTargets = document.querySelectorAll('main > section:not(.hero)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    revealTargets.forEach((element) => element.classList.add('reveal'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    revealTargets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 560)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('nombre')
    const email = formData.get('email')
    const subject = formData.get('asunto')
    const message = formData.get('mensaje')
    const emailSubject = encodeURIComponent(`${subject} — contacto desde el portfolio`)
    const emailBody = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`)

    window.location.href = `mailto:ridermc@gmail.com?subject=${emailSubject}&body=${emailBody}`
  }

  const handleBackToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    window.scrollTo({ top: 0, behavior })
  }

  return (
    <div className="site-shell" data-theme={theme}>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Rider Manrique, inicio">
          <svg className="brand-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
            <path d="M4 29V13l13 12 13-12v16" fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
            <path d="M11 29V7h8a6 6 0 0 1 0 12h-8m7 0 9 10" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
          </svg>
          <span className="brand-name">Rider Manrique</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Navegación principal">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'}
            title={theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
            <small>{theme === 'dark' ? 'Claro' : 'Oscuro'}</small>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Analista de Sistemas · Backend Developer</p>
            <h1 aria-label="Desarrollador Backend | Java & Spring Boot">Desarrollador<br /><span>Backend</span></h1>
            <p className="hero-role">Java & Spring Boot</p>
            <p className="hero-specialization">Construyendo soluciones, desarrollando APIs e integrando sistemas.</p>
            <p className="hero-description">
              Soy Analista de Sistemas graduado, orientado al desarrollo Backend, con experiencia práctica en diversos proyectos colaborativos de No Country. He participado en equipos de desarrollo bajo metodología Scrum, trabajando en la construcción de aplicaciones, servicios Backend e integración de tecnologías. Mi enfoque principal está en Java y Spring Boot, con conocimientos de Python, APIs REST, bases de datos SQL y desarrollo Full Stack.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">Ver mis proyectos <Arrow /></a>
              <a className="button button-ghost" href={cvUrl} target="_blank" rel="noopener noreferrer">
                Descargar CV en PDF <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-socials" aria-label="Redes profesionales">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <SocialIcon type="github" /><span>GitHub</span><Arrow />
              </a>
              <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <SocialIcon type="linkedin" /><span>LinkedIn</span><Arrow />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <figure className="profile-photo-wrap">
              <img src={riderPhoto} alt="Rider Manrique" />
              <figcaption><span className="status-dot" /> La Plata, Argentina</figcaption>
            </figure>
            <div className="code-window" aria-label="Ilustración de código backend">
              <div className="code-window-top"><span /><span /><span /><small>backend.java</small></div>
              <pre><code><span className="code-muted">// soluciones orientadas al backend</span>{'\n'}<span className="code-keyword">public class</span> <span className="code-class">Developer</span> {'{'}{'\n'}  <span className="code-keyword">return</span> <span className="code-string">"APIs REST"</span>;{'\n'}  <span className="code-comment">// Java · Spring Boot</span>{'\n'}{'}'}</code></pre>
              <div className="code-window-status"><span className="status-dot" /> servicios listos</div>
            </div>
          </div>
        </section>

        <section className="projects-area" id="proyectos">
          <div className="section-wrap projects-section">
            <div className="section-heading">
              <div>
                <div className="section-kicker">01 / Proyectos</div>
                <h2>Proyectos reales,<br /><span>soluciones concretas.</span></h2>
              </div>
              <p>Experiencias de desarrollo individuales y colaborativas. RepuSense, el proyecto más reciente, abre la lista.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
            </div>
          </div>

          <div className="featured-section" id="destacado">
            <div className="section-wrap">
              <div className="section-kicker">01 / Experiencia en proyectos colaborativos</div>
              <h2 className="featured-heading">Construcción en equipo,<br /><span>de la idea a la solución.</span></h2>
              <div className="featured-projects">
                {featuredProjects.map((project) => <FeaturedProject key={project.number} project={project} />)}
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / Stack tecnológico</div>
              <h2>Tecnologías para<br /><span>construir soluciones.</span></h2>
            </div>
            <p>Herramientas y tecnologías de mi perfil, organizadas por área de trabajo.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.label}>
                <div className="skill-group-heading">
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.label}</h3>
                </div>
                <p>{group.description}</p>
                <div className="skill-badges">
                  {group.items.map((item) => <TechBadge key={item} name={item} />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap about-section" id="sobre-mi">
          <div className="section-kicker">03 / Sobre mí</div>
          <div className="about-grid">
            <div>
              <h2>Backend con<br /><span>visión de sistema.</span></h2>
              <p className="lead">
                Soy Analista de Sistemas graduado, orientado al desarrollo Backend, con experiencia práctica en proyectos colaborativos de No Country.
              </p>
            </div>
            <div className="about-copy">
              <p>
                Mi enfoque principal está en Java y Spring Boot, con conocimientos de Python, APIs REST, bases de datos SQL y desarrollo Full Stack.
              </p>
              <p>
                He participado en equipos de desarrollo bajo metodología Scrum, trabajando en la construcción de aplicaciones, servicios Backend e integración de tecnologías.
              </p>
            </div>
          </div>
          <div className="strength-grid">
            {[
              ['01', 'Análisis', 'Análisis y resolución de problemas.'],
              ['02', 'APIs REST', 'Diseño e integración de servicios backend.'],
              ['03', 'Java + Spring', 'Desarrollo de lógica y aplicaciones backend.'],
              ['04', 'Datos', 'Integración con bases de datos relacionales.'],
              ['05', 'Scrum', 'Trabajo colaborativo en equipos ágiles.'],
              ['06', 'Full Stack', 'Conocimientos de frontend y backend.'],
            ].map(([number, title, description]) => (
              <article className="strength-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap education-section" id="formacion">
          <div className="section-kicker">04 / Formación</div>
          <div className="education-heading">
            <h2>Formación y<br /><span>aprendizaje continuo.</span></h2>
          </div>
          <div className="education-list">
            <article className="education-item">
              <span className="education-year">2021 — 2024</span>
              <div>
                <h3>Técnico Superior en Análisis de Sistemas</h3>
                <p>Instituto Superior de Formación Docente y Técnica N.º 210</p>
                <small>Graduado en 2024. Formación en análisis, diseño y desarrollo de sistemas, programación, bases de datos y desarrollo de soluciones informáticas.</small>
              </div>
              <span className="education-status">Graduado</span>
            </article>
            <article className="education-item">
              <span className="education-year">2006 — 2009</span>
              <div>
                <h3>Licenciatura en Informática <em>(estudios cursados)</em></h3>
                <p>Universidad Nacional de La Plata (UNLP)</p>
              </div>
              <span className="education-status">Estudios cursados</span>
            </article>
          </div>
          <div className="certifications-heading">
            <div>
              <span className="section-kicker">Formación complementaria</span>
              <h3>Certificaciones y cursos</h3>
            </div>
            <p>Recorrido de formación tecnológica.</p>
          </div>
          <div className="certifications-grid">
            {certificationGroups.map((group) => (
              <article className="certification-group" key={group.title}>
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <a href={item.link} target="_blank" rel="noopener noreferrer">
                        <span>{item.title}</span>
                        <small>{item.institution}{item.year ? ` · ${item.year}` : ''}</small>
                        <b aria-hidden="true">↗</b>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap curriculum-section" id="curriculum">
          <div className="section-kicker">05 / Currículum</div>
          <div className="curriculum-heading">
            <div>
              <h2>Mi perfil<br /><span>profesional</span></h2>
              <p>Experiencia práctica, formación académica y conocimientos técnicos en desarrollo de software.</p>
            </div>
            <div className="curriculum-actions">
              <a className="button button-primary" href={cvUrl} target="_blank" rel="noopener noreferrer">
                Abrir CV en Google Drive <Arrow />
              </a>
            </div>
          </div>
          <div className="curriculum-viewer">
            <div className="curriculum-viewer-header">
              <span><i className="status-dot" /> Vista previa del documento</span>
              <small>Google Drive · PDF</small>
            </div>
            <iframe
              className="curriculum-iframe"
              src={cvPreviewUrl}
              title="Vista previa del currículum de Rider Manrique"
              loading="lazy"
              allow="fullscreen"
              allowFullScreen
            />
          </div>
          <p className="curriculum-note">
            Podés abrir el documento en Google Drive o descargarlo desde el botón de la presentación principal.
          </p>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-wrap contact-grid">
            <div className="contact-copy">
              <div className="section-kicker">06 / Contacto</div>
              <h2>Conectemos y<br /><span>construyamos soluciones.</span></h2>
              <p>Estoy abierto a nuevas oportunidades profesionales, proyectos colaborativos y desafíos relacionados con el desarrollo de software.</p>
              <div className="contact-links">
                <a href="mailto:ridermc@gmail.com"><span className="contact-link-icon">@</span><span><small>Correo electrónico</small><strong>ridermc@gmail.com</strong></span><Arrow /></a>
                <a href={linkedInUrl} target="_blank" rel="noopener noreferrer"><span className="contact-link-icon">in</span><span><small>LinkedIn</small><strong>Perfil profesional</strong></span><Arrow /></a>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer"><span className="contact-link-icon"><SocialIcon type="github" /></span><span><small>GitHub</small><strong>@ridermanriquecueto</strong></span><Arrow /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Enviame un mensaje</h3>
              <p>Al enviar, se abrirá tu cliente de correo con el mensaje preparado.</p>
              <label htmlFor="nombre">Nombre<input id="nombre" name="nombre" autoComplete="name" placeholder="Tu nombre" required /></label>
              <label htmlFor="email">Correo electrónico<input id="email" name="email" type="email" autoComplete="email" placeholder="tu@email.com" required /></label>
              <label htmlFor="asunto">Asunto<input id="asunto" name="asunto" placeholder="Motivo de contacto" required /></label>
              <label htmlFor="mensaje">Mensaje<textarea id="mensaje" name="mensaje" rows="4" placeholder="Contame sobre tu propuesta..." required /></label>
              <button className="button button-primary" type="submit">Enviar mensaje <Arrow /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#inicio"><span className="brand-mark">RM</span><span>rider<span className="brand-accent">.</span>dev</span></a>
          <p>Analista de Sistemas · Backend Developer · La Plata, Buenos Aires</p>
          <div className="footer-socials">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
          </div>
          <small>© {new Date().getFullYear()} Rider Manrique</small>
        </div>
      </footer>

      <button
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Volver arriba"
        onClick={handleBackToTop}
      >
        ↑
      </button>
    </div>
  )
}
