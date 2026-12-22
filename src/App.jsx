import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, CircleCheck, Database, Globe2, Mail, Menu, Moon, Send, ShieldCheck, Sparkles, Sun, X, Zap } from 'lucide-react'
import './App.css'

const gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=nishi129530@gmail.com&su=Portfolio%20inquiry'

const projects = [
  { title: 'MP VATIS', subtitle: 'Madhya Pradesh Value Added Tax Information System', client: 'MPSeDC · Commercial Tax Department', date: 'Mar 2026 — Present', category: 'govtech', number: '01', accent: 'mint', description: 'A tax administration platform covering dealer registration, returns, payments, notices, assessment, recovery and appeals.', contributions: ['Test plans and cases for VAT, CST, PPT and EPT workflows', 'Form, upload, negative and boundary validation with SQL checks', 'REST API validation and Selenium regression with Java, TestNG and POM'], tags: ['Selenium', 'Java', 'Postman', 'SQL', 'Azure DevOps'] },
  { title: 'Boiler Activity', subtitle: 'Boiler Activity Management System', client: 'MPSeDC · Directorate of Boilers', date: 'Nov 2026 — Present', category: 'govtech', number: '02', accent: 'coral', description: 'A web application supporting boiler-related departmental activities and approval workflows.', contributions: ['Scenarios and cases derived from business requirements', 'Workflow, document upload and mandatory-field testing', 'API, SQL and regression coverage through release readiness'], tags: ['Selenium', 'TestNG', 'Postman', 'SQL', 'UAT'] },
  { title: 'IMS / NHM', subtitle: 'Inventory Management System', client: 'MPSeDC · National Health Mission, Madhya Pradesh', date: 'Mar 2026 — Sep 2026', category: 'healthcare', number: '03', accent: 'blue', description: 'A centralized inventory platform for requests, approvals, stock, reports, notifications and audit trails.', contributions: ['End-to-end testing from product creation to reporting', 'Role-based approvals, stock calculations and master data checks', 'UAT release notes and go-live contribution on 01-Sep-2026'], tags: ['SQL', 'UAT', 'Test cases', 'Release notes'] },
  { title: 'MPPSC Mobile', subtitle: 'Madhya Pradesh Public Service Commission', client: 'MPSeDC · Mobile Application', date: 'Aug 2025 — Jan 2026', category: 'examination', number: '04', accent: 'violet', description: 'A mobile experience where screen-level behavior had to stay consistent with backend records.', contributions: ['End-to-end workflows across the mobile application', 'SQL data checks and REST API validation with Postman', 'Selenium regression scripts using Java and TestNG'], tags: ['Mobile QA', 'Postman', 'Java', 'TestNG'] },
  { title: 'MP Bhawan', subtitle: 'General Administration Department', client: 'MPSeDC · Madhya Pradesh Bhawan bookings', date: 'Jan 2025 — Aug 2025', category: 'govtech', number: '05', accent: 'yellow', description: 'A booking and administrative workflow application built around reliable submissions and backend truth.', contributions: ['Plans, scenarios and cases for bookings and validations', 'Backend verification with SQL and API validation', 'Defect root-cause analysis, regression and UAT coordination'], tags: ['Selenium', 'SQL', 'Postman', 'UAT'] },
  { title: 'MPPSC Results', subtitle: 'Result Processing System', client: 'MPSeDC · Madhya Pradesh Public Service Commission', date: 'May 2024 — Aug 2025', category: 'examination', number: '06', accent: 'mint', description: 'An examination platform supporting marks, normalization, cutoffs, merit lists and final publication.', contributions: ['End-to-end testing for calculation and merit-list logic', 'SQL reconciliation of marks, cutoffs and rankings', 'API, Selenium regression and UAT reporting support'], tags: ['SQL', 'Postman', 'Java', 'Azure DevOps'] },
  { title: 'POS + Commerce', subtitle: 'Restaurant, Retail, Liquor and Salon', client: 'JSC Technocorp · Local merchants, Naperville / Chicago', date: 'Jun 2018 — May 2024', category: 'commerce', number: '07', accent: 'coral', description: 'A connected product across web, mobile and POS desktop for orders, payments, invoices and inventory.', contributions: ['Billing, ordering, payments and invoice generation', 'Order reconciliation between e-commerce and POS records', 'SQL verification, API validation and Selenium regression'], tags: ['Web', 'Mobile', 'POS', 'SQL', 'Selenium'] },
]

const capabilities = [
  { icon: ShieldCheck, index: '01', title: 'Manual & functional', text: 'Functional, UI, integration, regression, end-to-end, UAT and positive / negative / boundary coverage.', accent: 'mint' },
  { icon: Zap, index: '02', title: 'Automation', text: 'Selenium WebDriver, Java, TestNG, Playwright with Python, POM and data-driven testing.', accent: 'coral' },
  { icon: Globe2, index: '03', title: 'API validation', text: 'Postman, REST payloads, status codes, error handling and confidence across integrations.', accent: 'blue' },
  { icon: Database, index: '04', title: 'Data integrity', text: 'SQL, MySQL, backend verification, reconciliation, report checks and audit-ready evidence.', accent: 'violet' },
]

const experience = [
  { date: 'Jan 2025 — Present', role: 'Quality Analyst (QA)', company: 'Akal Info Systems Ltd.', context: 'deployed at MPSeDC, Government of Madhya Pradesh · Bhopal', current: true },
  { date: 'May 2024 — Dec 2024', role: 'Quality Analyst (QA)', company: 'Prime One', context: 'deployed at MPSeDC, Government of Madhya Pradesh · Bhopal' },
  { date: 'Jun 2018 — May 2024', role: 'Software Tester / Business Analyst', company: 'JSC Technocorp Pvt. Ltd.', context: 'Bhopal · POS and e-commerce product across web, mobile and desktop' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [lightTheme, setLightTheme] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] })
    ;['home', 'approach', 'work', 'experience', 'contact'].forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section) })
    return () => observer.disconnect()
  }, [])

  const filteredProjects = filter === 'all' ? projects : projects.filter((project) => project.category === filter)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={`site-shell ${lightTheme ? 'light-theme' : ''}`}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Nishi Kumari home"><span className="brand-mark">NK</span><span>Nishi Kumari<span className="brand-dot">.</span></span></a>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
          {['home', 'approach', 'work', 'experience', 'contact'].map((item) => <a key={item} href={`#${item}`} className={activeSection === item ? 'active' : ''} onClick={closeMenu}>{item === 'home' ? 'Home' : item === 'approach' ? 'How I test' : item[0].toUpperCase() + item.slice(1)}</a>)}
        </nav>
        <a className="topbar-cta" href={gmailComposeUrl} target="_blank" rel="noreferrer">Let&apos;s connect <ArrowUpRight size={15} /></a>
        <button className="theme-toggle" type="button" onClick={() => setLightTheme((theme) => !theme)} aria-pressed={lightTheme} aria-label={lightTheme ? 'Switch to dark theme' : 'Switch to light theme'}>{lightTheme ? <Moon size={16} /> : <Sun size={16} />}<span>{lightTheme ? 'Dark' : 'Light'}</span></button>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy reveal-up"><p className="eyebrow"><span className="eyebrow-line" /> QA ENGINEER / QUALITY ANALYST</p><h1>I make complex<br /><em>systems feel safe.</em></h1><p className="hero-intro">Nishi Kumari is a Quality Analyst with 8+ years of experience turning business risk into clear test coverage, reliable releases and evidence teams can trust.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDownRight size={18} /></a><a className="text-link" href={gmailComposeUrl} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={16} /></a></div><div className="hero-meta"><span><span className="status-dot" /> Available for QA opportunities</span><span className="meta-separator" /><span>Bhopal / Mumbai, India</span></div></div>
          <div className="hero-visual reveal-up delay-1" aria-label="Interactive test run dashboard"><div className="visual-grid" /><div className="orbit orbit-large" /><div className="orbit orbit-small" /><div className="hero-console"><div className="console-top"><span className="window-dots"><i /><i /><i /></span><span>release-readiness / v2.6.0</span><span className="console-live">LIVE</span></div><div className="console-title"><span>test_run</span><strong>MP VATIS</strong><span className="console-check"><Check size={13} /> passed</span></div><div className="console-body"><div className="donut"><span>98<small>%</small></span></div><div className="console-stats"><div><strong>248</strong><span>scenarios</span></div><div><strong>06</strong><span>defects open</span></div><div><strong>04</strong><span>layers covered</span></div></div></div><div className="console-bar"><span><CircleCheck size={14} /> UI / API / DB / UAT</span><span>run 14m 22s</span></div></div><div className="floating-tag tag-top"><Sparkles size={14} /> release confidence</div><div className="floating-tag tag-bottom"><span className="status-dot" /> all systems testable</div><div className="code-spark">{'{'}<span>quality</span>: true{'}'}</div></div>
        </section>

        <section className="proof-strip"><div><strong>8+</strong><span>years of experience</span></div><div><strong>07</strong><span>systems profiled</span></div><div><strong>04</strong><span>testing layers</span></div><div><strong>01</strong><span>quality mindset</span></div></section>

        <section className="section-pad approach" id="approach"><div className="section-heading reveal-up"><p className="eyebrow"><span className="eyebrow-line" /> MY QUALITY STACK</p><h2>Good testing is a<br /><em>conversation with risk.</em></h2><p>I move from the requirement to the interface, the API and the data underneath—so quality is understood as a system, not a final checkbox.</p></div><div className="capability-grid">{capabilities.map(({ icon: Icon, index, title, text, accent }, i) => <article className={`capability-card accent-${accent} reveal-up delay-${i + 1}`} key={title}><div className="card-top"><span className="card-index">{index}</span><Icon size={21} strokeWidth={1.5} /></div><h3>{title}</h3><p>{text}</p><span className="card-arrow"><ArrowUpRight size={18} /></span></article>)}</div></section>

        <section className="section-pad work-section" id="work"><div className="section-heading work-heading reveal-up"><div><p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK / 2018—2026</p><h2>Systems I&apos;ve helped<br /><em>ship with confidence.</em></h2></div><p>From public-service platforms to connected commerce products, the work is different. The throughline is always the same: understand the risk, test the edges, leave a clear trail.</p></div><div className="filters" role="group" aria-label="Filter selected work">{['all', 'govtech', 'healthcare', 'examination', 'commerce'].map((item) => <button key={item} type="button" className={filter === item ? 'filter-active' : ''} onClick={() => setFilter(item)}>{item === 'all' ? 'All work' : item}</button>)}</div><div className="project-grid">{filteredProjects.map((project) => <article className={`project-card project-${project.accent} reveal-up`} key={project.title}><div className="project-card-head"><span className="project-number">{project.number}</span><span className="project-type">{project.category}</span><ArrowUpRight size={19} /></div><div className="project-copy"><p className="project-date">{project.date}</p><h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p></div><div className="project-contributions"><span className="contribution-label">WHAT I TESTED</span>{project.contributions.map((contribution) => <div key={contribution}><Check size={14} />{contribution}</div>)}</div><div className="project-footer"><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-client">{project.client}</span></div></article>)}</div></section>

        <section className="experience-section" id="experience"><div className="experience-panel"><div className="experience-intro reveal-up"><p className="eyebrow">CAREER JOURNEY</p><h2>Experience.<br /><em>Built over time.</em></h2><p>My professional journey in software quality, testing and business analysis.</p><div className="experience-rule" /><div className="experience-stat"><strong>8+</strong><span>Years of professional experience</span></div></div><div className="experience-track"><div className="timeline">{experience.map((item) => <article className={`timeline-item ${item.current ? 'is-current' : ''}`} key={item.company}><span className="timeline-marker" /><div className="timeline-card"><div className="timeline-card-head"><span className="timeline-date">{item.date}</span>{item.current && <span className="current-badge">Current</span>}</div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.context}</p></div></article>)}</div><div className="education-card reveal-up"><div className="education-icon"><Check size={20} /></div><div><p className="eyebrow">EDUCATION</p><h3>B.E. in Computer Science (Software Engineering)</h3><p>RGPV, Bhopal · 2016<br /><strong>CGPA: 8.03 / 10</strong></p></div></div></div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="contact-card reveal-up"><div className="contact-main"><p className="eyebrow"><span className="eyebrow-line" /> NEXT RELEASE</p><h2>Have a system<br />worth getting <em>right?</em></h2><p>Let&apos;s talk about the product, the edge cases and the confidence you want at release time.</p><a className="button button-light" href={gmailComposeUrl} target="_blank" rel="noreferrer">Send an email <Send size={17} /></a></div><div className="contact-side"><div className="contact-ring"><Mail size={25} /></div><p>Prefer a direct line?</p><a href={gmailComposeUrl} target="_blank" rel="noreferrer">nishi129530@gmail.com</a><a href="tel:+916260967040">+91 6260967040</a><div className="social-links"><a href="https://linkedin.com/in/nishi-kumari-820b20142" target="_blank" rel="noreferrer" aria-label="LinkedIn"><ArrowUpRight size={17} /></a><a href={gmailComposeUrl} target="_blank" rel="noreferrer" aria-label="Email"><Mail size={17} /></a><a href="#home" aria-label="Back to top"><ArrowUpRight size={17} /></a></div></div></div></section>
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} Nishi Kumari</span><span>Built around quality, clarity and curiosity.</span><a href="#home">Back to top <ChevronDown size={14} className="footer-up" /></a></footer>
    </div>
  )
}

export default App
