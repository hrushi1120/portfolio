import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Database,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  MapPin,
  Phone,
  Server,
  Terminal,
} from 'lucide-react';
import Image from 'next/image';
import {
  education,
  focusSummary,
  profile,
  projects,
  skillGroups,
  training,
  type ProjectItem,
} from './content';
import { siteUrl } from './site-config';

const focusAreas = [
  {
    icon: Layout,
    label: 'Frontend interfaces',
    detail: 'HTML, CSS, JavaScript, React components',
  },
  {
    icon: Server,
    label: 'Backend services',
    detail: 'Node.js, Express.js, REST API routing',
  },
  {
    icon: Terminal,
    label: 'Programming logic',
    detail: 'Python, JavaScript, clean problem solving',
  },
  {
    icon: Database,
    label: 'SQL databases',
    detail: 'Relational schemas, structured queries',
  },
];

const heroTechnologies = [
  { name: 'Python', icon: '/skills/python.svg' },
  { name: 'JavaScript', icon: '/skills/javascript.svg' },
  { name: 'React', icon: '/skills/react.svg' },
  { name: 'Node.js', icon: '/skills/nodedotjs.svg' },
  { name: 'Express.js', icon: '/skills/express.svg' },
  { name: 'SQL', icon: '/skills/sql.svg' },
];

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <article className="project-showcase">
      <div className="project-media">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={1600}
          height={1000}
          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
          style={{ objectPosition: project.imagePosition }}
        />
        <div className="project-media-shade" />
        <div className="project-index">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{project.year}</span>
        </div>
        <span className="project-live-state">{project.status}</span>
      </div>
      <div className="project-info">
        <p className="project-label">
          <FolderKanban size={14} aria-hidden="true" /> {project.label}
        </p>
        <h3>{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.stack.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="project-actions">
            {project.links.map((link) => (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                key={link.href}
              >
                {link.type === 'code' ? (
                  <Code2 size={15} aria-hidden="true" />
                ) : (
                  <ExternalLink size={15} aria-hidden="true" />
                )}
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

const structuredProfile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  jobTitle: profile.role,
  description: `Third-year Computer Science and Engineering undergraduate at ${education.school} pursuing MERN Full Stack training through ${training.program}.`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
  },
  sameAs: [profile.github, profile.linkedin].filter(Boolean),
  knowsAbout: [
    'Python',
    'JavaScript',
    'HTML',
    'CSS',
    'React',
    'Node.js',
    'Express.js',
    'SQL',
    'MERN Full Stack',
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#about">
        Skip to portfolio content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredProfile) }}
      />
      <header className="site-shell" id="top">
        <nav className="topbar" aria-label="Primary navigation">
          <a
            className="wordmark"
            href="#top"
            aria-label={`${profile.name} home`}
          >
            {profile.initials}
            <span className="wordmark-dot">.</span>
          </a>
          <div className="nav-links" aria-label="Section links">
            <a href="#about">About</a>
            <a href="#work">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#training">Training</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="availability" href={`mailto:${profile.email}`}>
            <span aria-hidden="true" /> B.Tech CSE · Class of 2028
          </a>
        </nav>

        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">01 / Portfolio — {profile.location}</p>
            <h1>
              {profile.firstName}
              <br />
              {profile.lastName}
              <span className="accent-mark">↗</span>
            </h1>
            <p className="hero-role">
              Computer Science Undergraduate · Full Stack Web Development
            </p>
            <p className="hero-intro">
              Third-year Computer Science and Engineering undergraduate at Malla
              Reddy Engineering College with a CGPA of 8.42/10, building web
              applications and full stack engineering skills through MERN
              training at NxtWave.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore projects <ArrowDownRight aria-hidden="true" size={18} />
              </a>
              <a
                className="button button-light"
                href={`mailto:${profile.email}`}
              >
                Get in touch
              </a>
            </div>
            <div className="social-row" aria-label="Links">
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer">
                  ↗ GitHub
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  ↗ LinkedIn
                </a>
              )}
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" /> Email
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Technical focus">
            <div className="panel-orbit" aria-hidden="true">
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="orbit-core">DEV</span>
              <div className="hero-tech-icons">
                {heroTechnologies.map((technology) => (
                  <span className="hero-tech-icon" key={technology.name}>
                    <Image
                      src={technology.icon}
                      alt=""
                      width={25}
                      height={25}
                    />
                  </span>
                ))}
              </div>
            </div>
            <div className="panel-content">
              <p className="panel-label">Current focus</p>
              <p className="panel-status">MERN Full Stack &amp; Web Dev</p>
              <div className="signal-list">
                <span>React &amp; CSS</span>
                <span>Node.js &amp; Express</span>
                <span>Python &amp; JS</span>
                <span>SQL Databases</span>
              </div>
              <p className="panel-location">
                <MapPin size={15} aria-hidden="true" /> MREC ·{' '}
                {profile.location}
              </p>
            </div>
          </aside>
        </section>

        <div
          className="hero-footer"
          aria-label="Academic and training highlights"
        >
          <p>
            <strong>8.42</strong> CGPA / 10 at MREC
          </p>
          <p>
            <strong>2028</strong> Expected B.Tech Graduation
          </p>
          <p>
            <strong>MERN</strong> NxtWave Full Stack Track
          </p>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div>
          PYTHON &amp; JAVASCRIPT <span>✦</span> HTML, CSS &amp; REACT{' '}
          <span>✦</span> NODE.JS &amp; EXPRESS.JS <span>✦</span> SQL DATABASES{' '}
          <span>✦</span> MERN FULL STACK <span>✦</span> COMPUTER SCIENCE{' '}
          <span>✦</span>
        </div>
      </div>

      <section className="section section-about" id="about">
        <div className="section-grid site-shell">
          <div className="section-kicker">
            <p>02 / Profile</p>
            <span>How I learn &amp; build</span>
          </div>
          <div className="about-body">
            <h2>
              Full stack foundations.
              <br />
              Built step by step.
            </h2>
            <p className="about-lead">
              I am a third-year Computer Science and Engineering undergraduate
              at Malla Reddy Engineering College with an 8.42/10 CGPA, focused
              on writing clean code across frontend, backend, and database
              layers.
            </p>
            <p className="about-copy">
              Through MERN Full Stack training at NxtWave and my undergraduate
              coursework, I am building practical fluency in Python, JavaScript,
              HTML, CSS, React, Node.js, Express.js, and SQL while working on
              software and web development projects.
            </p>
            <div className="focus-grid">
              {focusAreas.map(({ icon: Icon, label, detail }, index) => (
                <article className="focus-card" key={label}>
                  <div className="focus-top">
                    <Icon size={22} aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="site-shell">
          <div className="section-heading-row">
            <div>
              <p className="section-label">03 / Projects</p>
              <h2>
                Core stack.
                <br />
                Selected work.
              </h2>
            </div>
            <div className="projects-intro">
              <p className="section-note">
                Featured web work and ongoing full stack builds across React,
                Node.js, Express.js, Python, and SQL.
              </p>
              {profile.github && (
                <a
                  className="text-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View all repositories{' '}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <div className="projects-bento">
            {projects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                key={project.title}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-skills" id="skills">
        <div className="site-shell">
          <div className="section-heading-row skills-heading">
            <div>
              <p className="section-label">04 / Toolkit</p>
              <h2>
                Clean fundamentals.
                <br />
                Full stack toolkit.
              </h2>
            </div>
            <p className="section-note">
              Technical skills spanning programming languages, React frontend
              development, Node.js and Express.js backends, and SQL databases.
            </p>
          </div>
          <div className="skills-table">
            {skillGroups.map((group) => (
              <article className="skill-group-card" key={group.title}>
                <div className="skill-group-head">
                  <span className="skill-number">{group.number}</span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-logo-grid">
                  {group.skills.map((skill) => (
                    <div className="skill-logo" key={skill.name}>
                      <div className="skill-logo-image">
                        <Image src={skill.icon} alt="" width={27} height={27} />
                      </div>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-experience" id="training">
        <div className="section-grid site-shell">
          <div className="section-kicker light-kicker">
            <p>05 / Training</p>
            <Layers aria-hidden="true" size={30} />
          </div>
          <div className="experience-body">
            <div className="experience-head">
              <div>
                <p>{training.period}</p>
                <h2>{training.role}</h2>
              </div>
              <div className="experience-company">
                <strong>{training.program}</strong>
                <span>{training.location}</span>
              </div>
            </div>
            <p className="experience-summary">{training.summary}</p>
            <ul className="experience-list">
              {training.highlights.map((highlight) => (
                <li key={highlight}>
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-learning" id="education">
        <div className="site-shell">
          <p className="section-label">06 / Education &amp; focus</p>
          <div className="learning-grid">
            <article className="learning-card education-card">
              <div className="learning-icon">
                <GraduationCap size={30} aria-hidden="true" />
              </div>
              <p className="card-overline">Education</p>
              <h2>{education.degree}</h2>
              <p>{education.school}</p>
              <div className="learning-meta">
                <span>{education.period}</span>
                <span>{education.score}</span>
              </div>
            </article>
            <article className="learning-card publication-card">
              <div className="learning-icon">
                <Code2 size={30} aria-hidden="true" />
              </div>
              <p className="card-overline">Technical Focus</p>
              <h2>{focusSummary.title}</h2>
              <p>{focusSummary.detail}</p>
              <div className="learning-meta">
                <span>{focusSummary.label}</span>
                <span>{focusSummary.badge}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="section section-contact" id="contact">
        <div className="site-shell">
          <p className="section-label">07 / Contact</p>
          <div className="contact-main">
            <h2>
              Want to connect?
              <br />
              Let&apos;s talk.
            </h2>
            <a
              className="contact-arrow"
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
            >
              <ArrowUpRight size={56} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-grid">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              <span>Email</span>
              <strong>{profile.email}</strong>
            </a>
            <a href={`tel:${profile.phone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>Phone</span>
              <strong>{profile.phone}</strong>
            </a>
            <div>
              <GraduationCap size={18} aria-hidden="true" />
              <span>College</span>
              <strong>Malla Reddy Engineering College</strong>
            </div>
            <div>
              <MapPin size={18} aria-hidden="true" />
              <span>Standing</span>
              <strong>B.Tech CSE · 2028 (8.42 CGPA)</strong>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 {profile.name}</p>
            <div>
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              )}
              <a href={`mailto:${profile.email}`}>Email ↗</a>
            </div>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
