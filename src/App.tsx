'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  ArrowRight, ArrowUp, BriefcaseBusiness, Cloud, Code2, Database,
  Download, Mail, Menu, Network, Rocket, Send,
  ServerCog, TerminalSquare, X,
} from 'lucide-react'
import { portfolioData } from './data/portfolio'

const navItems = portfolioData.navItems

const skillIconMap = {
  database: Database,
  code: Code2,
  terminal: TerminalSquare,
  cloud: Cloud,
}

const skillGroups = portfolioData.skillGroups
const projects = [...portfolioData.projects, ...portfolioData.projectIdeas]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }

    window.addEventListener('scroll', onScroll)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '')
    const email = String(form.get('email') || '')
    const message = String(form.get('message') || '')
    window.location.href = `mailto:${portfolioData.contact.email}?subject=Portfolio enquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(`${message}\n\nFrom: ${email}`)}`
  }

  return (
    <main>
      <div className="noise" />
      <header className={scrolled ? 'nav scrolled' : 'nav'}>
        <button className="brand" onClick={() => scrollTo('hero')} aria-label="Back to top">
          <span>{portfolioData.identity.initials}</span><b>{portfolioData.identity.brandName}</b>
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)}>{item}</button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => scrollTo('Contact')}>Let&apos;s Talk <ArrowRight size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <button
        className={menuOpen ? 'nav-backdrop open' : 'nav-backdrop'}
        onClick={() => setMenuOpen(false)}
        aria-label="Close navigation"
        tabIndex={menuOpen ? 0 : -1}
      />

      <section className="hero section" id="hero">
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hello">HELLO, I&apos;M</p>
            <h1>{portfolioData.identity.firstName}<br /><span>{portfolioData.identity.lastName}</span></h1>
            <h2>{portfolioData.identity.tagline}</h2>
            <p className="roles">{portfolioData.identity.roles.map((role, index) => <span key={role}>{index > 0 && <i />} {role}</span>)}</p>
            <p className="hero-description">{portfolioData.identity.heroDescription}</p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo('Projects')}>View My Projects <ArrowRight size={17} /></button>
              <a className="button secondary" href={portfolioData.identity.resumePath} download><Download size={17} /> Download Resume</a>
              <button className="text-button" onClick={() => scrollTo('Contact')}>Let&apos;s Connect</button>
            </div>
            <div className="socials">
              <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={18} /> GitHub</a>
              <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={18} /> LinkedIn</a>
            </div>
          </motion.div>

          <motion.div className="pipeline-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-header"><span>LIVE DATA FLOW</span><b>●</b></div>
            <div className="pipeline">
              {[
                ['01', 'DATABASE', Database], ['02', 'PIPELINE', Network], ['03', 'PROCESS', ServerCog], ['04', 'CLOUD', Cloud], ['05', 'ANALYTICS', Rocket],
              ].map(([num, label, Icon], index) => {
                const IconComponent = Icon as typeof Database
                return <div className="pipeline-node-wrap" key={String(label)}>
                  {index > 0 && <div className="pipeline-line"><span /></div>}
                  <motion.div className="pipeline-node" animate={{ y: [0, -5, 0] }} transition={{ duration: 3 + index * 0.3, repeat: Infinity }}>
                    <small>{String(num).padStart(2, '0')}</small>
                    <IconComponent size={24} />
                    <strong>{String(label)}</strong>
                  </motion.div>
                </div>
              })}
            </div>
            <div className="code-float code-one"><span>PYTHON</span> pipeline.run()</div>
            <div className="code-float code-two"><span>SQL</span> SELECT insight</div>
            <div className="visual-footer"><div><small>THROUGHPUT</small><b>24.8 <em>GB/s</em></b></div><div className="signal-bars"><i/><i/><i/><i/><i/><i/></div></div>
          </motion.div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-heading"><span>01 / ABOUT</span><h2>Where systems meet <em>story.</em></h2></div>
        <div className="about-grid">
          <div className="story-card glass-card">
            <p className="lead">{portfolioData.about.lead}</p>
            <p>{portfolioData.about.description}</p>
            <div className="interest-tags">{portfolioData.about.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
            <div className="philosophy-block">
              <div className="philosophy-heading"><small>PERSONAL PHILOSOPHY</small><h3>{portfolioData.philosophy.heading}</h3></div>
              <p>{portfolioData.philosophy.description}</p>
              <div className="philosophy-principles">
                {portfolioData.philosophy.principles.map((principle) => <span key={principle}>{principle}</span>)}
              </div>
              <strong className="philosophy-motto">{portfolioData.philosophy.motto}</strong>
            </div>
          </div>
          <div className="profile-card glass-card">
            <Image src={portfolioData.identity.profileImage} alt="Portrait of Susanta Gorai" fill sizes="(max-width: 900px) 100vw, 40vw" priority />
            <div className="profile-overlay">
              <span className="profile-status"><i /> AVAILABLE TO CONNECT</span>
              <div>
                <strong>{portfolioData.identity.name}</strong>
                <small>Data Engineering · Systems · Development</small>
              </div>
            </div>
          </div>
          <div className="timeline-card glass-card">
            <div className="timeline-summary">
              <div className="year-number">02<sup>+</sup></div>
              <div><small>PROFESSIONAL EXPERIENCE</small><strong>{portfolioData.experience.years}</strong></div>
            </div>
            <div className="company-row"><BriefcaseBusiness size={20} /><div><small>CURRENT JOURNEY</small><strong>{portfolioData.experience.company}</strong></div></div>
          </div>
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="section-heading"><span>02 / EXPERTISE</span><h2>The technology <em>toolbox.</em></h2></div>
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = skillIconMap[group.icon as keyof typeof skillIconMap]
            return <motion.article className={`skill-card glass-card ${group.primary ? 'primary-skill' : ''}`} key={group.title} whileHover={{ y: -6 }}>
              <div className="skill-top"><span>{group.number}</span><Icon size={24} /></div>
              <h3>{group.title}</h3>
              {group.primary && <div className="primary-label">PRIMARY SPECIALIZATION</div>}
              {group.primary && (
                <div className="data-flow" aria-label="Data engineering flow">
                  <span>DATA</span><i /><span>PIPELINE</span><i /><span>INSIGHT</span>
                </div>
              )}
              <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </motion.article>
          })}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading"><span>03 / SELECTED WORK</span><h2>Systems in <em>the making.</em></h2></div>
        <div className="project-filter"><span className="active">All systems</span><span>Data Engineering</span><span>Development</span></div>
        <div className="projects-grid">
          {projects.map((project, index) => <motion.article className="project-card glass-card" key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
            <div className="project-meta"><span>{project.category}</span><b>{project.status}</b></div>
            <div className="project-index">0{index + 1}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="architecture"><small>ARCHITECTURE</small><strong>{project.architecture}</strong></div>
            <div className="project-links">
              {project.github ? <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.title}`}><Code2 size={16} /> Repository</a> : <span className="project-link-placeholder">Repository coming soon</span>}
              {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowRight size={15} /></a>}
            </div>
          </motion.article>)}
        </div>
        <p className="project-note">Project concepts shown here are proposed work and are clearly marked until completed project details are available.</p>
      </section>

      <section className="experience section" id="experience">
        <div className="section-heading"><span>04 / EXPERIENCE</span><h2>Industry journey.</h2></div>
        <article className="experience-panel glass-card">
          <div className="exp-brand"><div className="tcs-mark">tcs</div><span>PROFESSIONAL EXPERIENCE</span></div>
          <div className="exp-content"><div className="exp-top"><div><p>JOB TITLE</p><h3>{portfolioData.experience.designation}</h3></div><div className="tenure"><small>TENURE</small><strong>{portfolioData.experience.years}</strong></div></div><h4>{portfolioData.experience.company} ({portfolioData.experience.companyShort})</h4><p>{portfolioData.experience.description}</p><div className="exp-tags">{portfolioData.experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </article>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-panel">
          <div className="contact-copy"><div className="eyebrow">AVAILABLE FOR COLLABORATION</div><h2>Let&apos;s build something <em>meaningful.</em></h2><p>Interested in Data Engineering, technology, or building something impactful? Let&apos;s connect.</p><div className="contact-links"><a href={`mailto:${portfolioData.contact.email}`}><Mail/> <div><small>EMAIL</small><strong>{portfolioData.contact.email}</strong></div></a><a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness/><div><small>LINKEDIN</small><strong>LinkedIn Profile</strong></div></a><a href={portfolioData.contact.github} target="_blank" rel="noreferrer"><Code2/><div><small>GITHUB</small><strong>GitHub Profile</strong></div></a></div></div>
          <form className="contact-form" onSubmit={submitForm}><label>Name<input name="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" placeholder="you@example.com" required /></label><label>Message<textarea name="message" placeholder="Tell me about your idea..." rows={5} required /></label><button className="button primary" type="submit">Send Message <Send size={17} /></button></form>
        </div>
      </section>

      <footer><button className="brand" onClick={() => scrollTo('hero')}><span>{portfolioData.identity.initials}</span><b>{portfolioData.identity.brandName}</b></button><p>© {portfolioData.identity.copyrightYear} {portfolioData.identity.name} · Built with purpose</p><button className="back-top" onClick={() => scrollTo('hero')} aria-label="Back to top"><ArrowUp size={18}/></button></footer>
    </main>
  )
}

export default App
