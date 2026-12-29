import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CloudUpload,
  Copy,
  Github,
  Linkedin,
  LockKeyhole,
  Menu,
  Network,
  ScanSearch,
  ShieldCheck,
  Moon,
  Sun,
  X,
} from 'lucide-react'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`

const skillGroups = [
  {
    name: 'Cybersecurity & GRC',
    skills: [
      { name: 'Web Application VAPT', level: 80 },
      { name: 'Security Monitoring', level: 83 },
      { name: 'Incident Response', level: 84 },
      { name: 'Threat Detection & Risk Assessment', level: 79 },
      { name: 'Governance, Risk & Compliance (GRC)', level: 75 },
    ],
  },
  {
    name: 'Cloud & Infrastructure',
    skills: [
      { name: 'Amazon Web Services (AWS) & AWS EC2', level: 66 },
      { name: 'Amazon Linux', level: 71 },
      { name: 'Web Server Nginx', level: 67 },
      { name: 'DNS Configuration', level: 73 },
    ],
  },
  {
    name: 'Networking',
    skills: [
      { name: 'TCP/IP, IPv4 & IPv6', level: 81 },
      { name: 'Routing & Switching', level: 77 },
      { name: 'Firewalls & IDS/IPS', level: 80 },
      { name: 'Subnetting', level: 86 },
      { name: 'VLAN', level: 69 },
    ],
  },
  {
    name: 'Security & Testing Tools',
    skills: [
      { name: 'Burp Suite', level: 84 },
      { name: 'OWASP ZAP', level: 78 },
      { name: 'Wireshark', level: 82 },
      { name: 'Nmap', level: 89 },
      { name: 'Kali Linux', level: 90 },
    ],
  },
  {
    name: 'Web, Scripting & Programming',
    skills: [
      { name: 'Python 3', level: 76 },
      { name: 'Bash, PowerShell & Shell Scripting', level: 76 },
      { name: 'HTML, CSS & JavaScript', level: 64 },
      { name: 'MERN Stack Development', level: 53 },
    ],
  },
]

const projects = [
  {
    number: '01',
    name: 'MIRROR 2K27',
    type: 'FREELANCE CLOUD DEPLOYMENT · NOV 2026',
    description: 'Independently deployed the backend for a teammate-built full-stack client portal: provisioned Amazon Linux on AWS EC2, configured Nginx as a reverse proxy for the Node.js/Express API, mapped the custom domain with DNS A-records, and enabled HTTPS with Let’s Encrypt.',
    stack: ['AWS EC2', 'Amazon Linux', 'Nginx', 'Let’s Encrypt', 'DNS', 'Node.js', 'Express'],
    icon: CloudUpload,
    tone: 'mint',
    visual: 'cloud-deploy',
  },
  {
    number: '02',
    name: 'Pyinex',
    type: 'WEB APPLICATION SECURITY',
    description: 'A security-focused tool designed to identify phishing, domain enumeration, and social engineering attempts.',
    stack: ['Python', 'JavaScript', 'Google Search API', 'SSL Search API'],
    icon: ScanSearch,
    tone: 'mint',
    visual: 'pyinex',
  },
  {
    number: '03',
    name: 'Chat-CT',
    type: 'SECURE WEB CHAT · APR 2026',
    description: 'A secure messaging concept with selectable protection levels and layered identity, AES-GCM, password, and DCT steganography controls.',
    stack: ['Python WebSockets', 'AES-GCM', 'DCT steganography', 'SQLite'],
    icon: LockKeyhole,
    tone: 'coral',
    visual: 'chat-ct',
  },
]

const certifications = [
  {
    mark: 'CCNA',
    title: 'Cisco - CCNA 200-301',
    provider: 'Udemy',
    image: publicAsset('images/certificates/ccna-course.jpg'),
    completion: '29 October 2026',
    validity: 'Course-completion certificate; no expiry date.',
    purpose: 'A self-paced course covering core topics in the Cisco CCNA 200-301 exam blueprint. This is a course-completion certificate, not a Cisco-issued CCNA certification.',
    skills: ['Network fundamentals and subnetting', 'Routing, switching, and VLANs', 'IP connectivity and services', 'Network security fundamentals', 'Automation concepts'],
  },
  {
    mark: 'ISC²',
    title: 'Certified in Cybersecurity (CC)',
    provider: 'ISC2',
    image: publicAsset('images/certificates/isc2-cc.png'),
    completion: 'Issued 20 March 2025',
    validity: 'Valid for 3 years; expires 20 March 2028.',
    purpose: 'Validates foundational knowledge for beginning a career in cybersecurity and understanding essential security practices.',
    skills: ['Security principles', 'Access control concepts', 'Network security', 'Security operations', 'Business continuity and incident response'],
  },
  {
    mark: 'EH',
    title: 'Ethical Hacker',
    provider: 'Cisco Networking Academy',
    image: publicAsset('images/certificates/cisco-ethical-hacker.png'),
    completion: '15 July 2025',
    validity: 'No expiry date shown on the certificate.',
    purpose: 'Course completion covering ethical hacking fundamentals and responsible security assessment concepts.',
    skills: ['Ethical hacking principles', 'Security assessment fundamentals', 'Recognizing common weaknesses', 'Responsible security practices'],
  },
  {
    mark: 'NS',
    title: 'Network Security Fundamentals',
    provider: 'Palo Alto Networks Cybersecurity Academy',
    image: publicAsset('images/certificates/palo-alto-network-security.png'),
    completion: '26 October 2024',
    validity: 'No expiry date shown on the certificate.',
    purpose: 'Introduces foundational concepts and practices for understanding and protecting network environments.',
    skills: ['Network security fundamentals', 'Threat awareness', 'Security control concepts', 'Defensive security practices'],
  },
]

const technologyDescriptions = {
  'AWS EC2': 'Virtual servers in AWS used to host the application backend.',
  'Amazon Linux': 'The Linux operating system running on the EC2 server.',
  Nginx: 'Reverse proxy that routes web requests to the application.',
  'Let’s Encrypt': 'Certificate authority used to enable HTTPS.',
  DNS: 'Connects the custom domain to the server with an A-record.',
  'Node.js': 'JavaScript runtime used to run server-side applications.',
  Express: 'Node.js framework used to build the backend API.',
  Python: 'Programming language used to build the security tool.',
  JavaScript: 'Language used for interactive web functionality.',
  'Google Search API': 'Provides programmatic access to search results.',
  'SSL Search API': 'Helps retrieve SSL and certificate-related information.',
  'Python WebSockets': 'Supports real-time, two-way communication in Python.',
  'AES-GCM': 'Authenticated encryption for protecting message data.',
  'DCT steganography': 'Conceals data within image frequency components.',
  SQLite: 'Lightweight relational database stored in a local file.',
}

function App() {
  const [activeSkillCategory, setActiveSkillCategory] = useState(0)
  const [expandedSkill, setExpandedSkill] = useState(null)
  const [copied, setCopied] = useState(false)
  const [activeCertificate, setActiveCertificate] = useState(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    let isVisible = false

    function updateBackToTopVisibility() {
      const shouldShow = window.scrollY > 360
      if (shouldShow !== isVisible) {
        isVisible = shouldShow
        setShowBackToTop(shouldShow)
      }
    }

    updateBackToTopVisibility()
    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateBackToTopVisibility)
  }, [])

  useEffect(() => {
    if (!activeCertificate) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setActiveCertificate(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeCertificate])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('gkavinkumar.gk@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:gkavinkumar.gk@gmail.com'
    }
  }

  function handleContactSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = `Portfolio contact from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    window.location.href = `mailto:gkavinkumar.gk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Kavinkumar G, home"><span className="wordmark-mark">GK<span>.</span></span><span className="wordmark-label">CYBERSECURITY<br />ENTHUSIAST</span></a>
        <div className="nav-actions">
          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((menuOpen) => !menuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`main-nav${isMenuOpen ? ' is-open' : ''}`} id="main-navigation" aria-label="Main navigation">
            <a href="#work" onClick={() => setIsMenuOpen(false)}>Selected work</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)}>Capabilities</a>
            <a href="#journey" onClick={() => setIsMenuOpen(false)}>Journey</a>
            <a className="nav-contact" href="#contact" onClick={() => setIsMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-divider">/</span> Bangalore, Karnataka, India</div>
            <h1>Kavinkumar<br /><span>G</span><i className="hero-period">.</i></h1>
            <p className="hero-role">Cybersecurity Engineer<span className="role-slash"> / </span>Aspiring Ethical HAckER</p>
            <p className="hero-intro">I turn curiosity into practical security—finding vulnerabilities, understanding real-world threats, and helping applications become safer.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <button className="button button-quiet copy-email-text" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={15} />}{copied ? 'Email copied' : 'Copy email'}</button>
            </div>
            <a className="scroll-hint" href="#profile"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          </div>
          <div className="hero-art">
            <span className="hero-ground-shadow" aria-hidden="true" />
            <img className="hero-sticker" src={publicAsset('images/cybersecurity-hero.png')} alt="A friendly cybersecurity professional working at a laptop" />
            <p className="hero-art-note"><span>SECURITY MINDSET</span><strong>Curious by nature.<br />Secure by Curiosity.</strong></p>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line" /><span>03</span></div>
        </section>

        <section className="profile-band" id="profile">
          <div className="section-wrap profile-grid">
            <div className="profile-aside">
              <p className="section-kicker">01 / ABOUT ME</p>
              <div className="profile-strengths-wrap">
                <p className="profile-strengths-label">PERSONAL STRENGTHS</p>
                <ul className="profile-strengths">
                  <li>Attention to detail</li>
                  <li>Time management</li>
                  <li>Active listening</li>
                  <li>Analytical thinking</li>
                  <li>Perfectionism</li>
                </ul>
              </div>
            </div>
            <div className="profile-content">
              <h2>Building a stronger<br />security <span>mindset.</span></h2>
              <p>
                I’m a Cyber Security graduate focused on strengthening <span className="profile-accent">Cybersecurity, Networks security and Monitering, and Cloud environments</span>. My foundation includes vulnerability assessment, secure code analysis, threat modeling, and risk assessment. I’m interested in the full security lifecycle—from identifying and prioritizing risks to applying practical safeguards and helping build dependable, production-ready systems. I bring a curious, methodical approach and a commitment to continuous learning.
              </p>
              <div className="profile-facts">
                <div><strong>8.6</strong><span>CGPA</span></div>
                <div><strong>2022—26</strong><span>B.E. CYBER SECURITY</span></div>
                <div><strong>India</strong><span>ERODE, TAMIL NADU</span></div>
              </div>
            </div>
            <div className="profile-stamp"><ShieldCheck size={28} strokeWidth={1.4} /><span>THINK<br />SECURE</span><i>✳</i></div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><p className="section-kicker">02 / THINGS I’VE BUILT</p><h2>Selected <span>Work</span></h2></div>
            <p className="heading-note">Hands-on projects exploring safer, more thoughtful digital experiences.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => {
              const ProjectIcon = project.icon
              return <article className={`project-row ${project.tone} ${project.visual || ''}`} key={project.name}>
                <div className="project-number">{project.number}<span /></div>
                <div className="project-main">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => (
                      <span className="project-tech" key={item} tabIndex={0} aria-label={`${item}: ${technologyDescriptions[item]}`}>
                        {item}
                        <span className="project-tech-description" aria-hidden="true">{technologyDescriptions[item]}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-visual" aria-hidden="true"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-core"><ProjectIcon size={34} strokeWidth={1.3} /></div><span className="visual-code">{project.number} / SEC</span></div>
                <ArrowUpRight className="project-arrow" size={19} aria-hidden="true" />
              </article>
            })}
          </div>
        </section>

        <section className="capabilities" id="skills">
          <div className="section-wrap capabilities-grid">
            <div className="capabilities-heading"><p className="section-kicker">03 / WHAT I BRING</p><h2>Skills in<br /><span>practice.</span></h2><p>Hands-on capabilities across cybersecurity, cloud infrastructure, networking, and software development. Select a category to explore my self-assessed proficiency.</p><div className="capabilities-symbol"><Network size={44} strokeWidth={1} /><span>CONNECTED.<br />PROTECTED.</span></div></div>
            <div className="skills-panel">
              <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                {skillGroups.map((group, index) => (
                  <button
                    key={group.name}
                    className={activeSkillCategory === index ? 'skill-tab active' : 'skill-tab'}
                    id={`skill-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={activeSkillCategory === index}
                    aria-controls={`skill-panel-${index}`}
                    onClick={() => {
                      setActiveSkillCategory(index)
                      setExpandedSkill(null)
                    }}
                  >
                    {group.name}<ArrowUpRight size={13} />
                  </button>
                ))}
              </div>
              <div className="skill-content" role="tabpanel" id={`skill-panel-${activeSkillCategory}`} aria-labelledby={`skill-tab-${activeSkillCategory}`} key={activeSkillCategory}>
                <p className="skill-count">CAPABILITY SET / 0{activeSkillCategory + 1}</p>
                <ul>
                  {skillGroups[activeSkillCategory].skills.map((skill, index) => {
                    const isExpanded = expandedSkill === skill.name
                    return (
                      <li className={`skill-entry${isExpanded ? ' is-expanded' : ''}`} key={skill.name}>
                        <button
                          className="skill-row"
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedSkill(isExpanded ? null : skill.name)}
                        >
                          <span className="skill-index">0{index + 1}</span>
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-check" aria-hidden="true">+</span>
                        </button>
                        {isExpanded && (
                          <div className="skill-detail">
                            <span className="skill-level-value">{skill.level}%</span>
                            <div
                              className="skill-level-track"
                              role="progressbar"
                              aria-label={`${skill.name} self-assessed skill level`}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={skill.level}
                            >
                              <span style={{ width: `${skill.level}%` }} />
                            </div>
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
              <p className="skills-footnote">Skill levels are self-assessed and reflect my current hands-on confidence.</p>
            </div>
          </div>
        </section>

        <section className="journey section-wrap" id="journey">
          <div className="section-heading journey-heading"><div><p className="section-kicker">04 / LEARNING IN PRACTICE</p><h2>The <span>journey</span></h2></div><p className="heading-note">Building on my foundations and looking ahead to the next opportunity.</p></div>
          <div className="journey-layout">
            <div className="journey-timeline">
              <span className="timeline-rail" aria-hidden="true"><i /></span>
              <div className="timeline-note">
                <p className="timeline-label">NEXT CHAPTER</p>
                <h3>Open to opportunities</h3>
                <p>Exploring entry-level cybersecurity roles, internships, and hands-on training opportunities.</p>
              </div>
            </div>
            <aside className="credentials">
              <p className="section-kicker">CERTIFICATIONS & COURSES</p>
              <div className="credential-list">
                {certifications.map((certificate) => (
                  <button
                    className="credential-item"
                    key={certificate.title}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setActiveCertificate(certificate)}
                  >
                    <span className="credential-mark">{certificate.mark}</span>
                    <span>{certificate.title}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <p className="credential-note">Select a certificate to view its details.</p>
            </aside>
          </div>
        </section>

        <section className="education-band">
          <div className="section-wrap education-grid"><p className="section-kicker">05 / EDUCATION</p><div><h2>Grounded in<br /><span>Curiosity.</span></h2></div><div className="education-record"><p>2022 — 2026</p><h3>B.E. Cyber Security</h3><span>Muthayammal Engineering College<br />Rasipuram · CGPA 8.6</span></div><div className="education-record"><p>2020 — 2022</p><h3>Higher Secondary</h3><span>Govt. Model Hr Sec School<br />Anthiyur · 75%</span></div><div className="education-record"><p>2020</p><h3>Class 10</h3><span>Govt. Model Hr Sec School<br />Anthiyur · 82%</span></div></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-top"><p className="section-kicker">06 / START A CONVERSATION</p><span>OPEN TO OPPORTUNITIES <i className="status-dot" /></span></div>
          <h2>Let’s make<br />things <span>safer.</span></h2>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="How should I address you?" required />
            </label>
            <label>
              <span>Email address</span>
              <input autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label className="contact-message-field">
              <span>Message</span>
              <textarea name="message" rows="3" placeholder="What would you like to discuss?" required />
            </label>
            <button className="contact-submit" type="submit">Prepare email <ArrowUpRight size={17} /></button>
            <p className="contact-form-note">Your email app will open with your message ready to send.</p>
          </form>
          <div className="contact-bottom"><a className="contact-email" href="https://mail.google.com/mail/?view=cm&fs=1&to=gkavinkumar.gk%40gmail.com" target="_blank" rel="noreferrer" aria-label="Email Kavinkumar using Gmail">gkavinkumar.gk@gmail.com <ArrowUpRight size={20} /></a><div className="social-links"><a href="https://www.linkedin.com/in/g-kavinkumar-gk" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="https://github.com/g-kavinkumar-gk" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a></div></div>
        </section>
      </main>

      {activeCertificate && (
        <div
          className="certificate-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveCertificate(null)
          }}
        >
          <section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title">
            <button className="certificate-close" type="button" aria-label="Close certificate details" onClick={() => setActiveCertificate(null)}>
              <X size={20} />
            </button>
            <div className="certificate-preview">
              <img src={activeCertificate.image} alt={`${activeCertificate.title} certificate awarded to Kavinkumar G`} />
            </div>
            <div className="certificate-content">
              <p className="certificate-provider">{activeCertificate.provider}</p>
              <h2 id="certificate-title">{activeCertificate.title}</h2>
              <p className="certificate-purpose">{activeCertificate.purpose}</p>
              <div className="certificate-dates">
                <div><span>COMPLETION / ISSUE</span><strong>{activeCertificate.completion}</strong></div>
                <div><span>VALIDITY</span><strong>{activeCertificate.validity}</strong></div>
              </div>
              <div className="certificate-skills">
                <h3>Topics & skills</h3>
                <ul>{activeCertificate.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            </div>
          </section>
        </div>
      )}

      <button
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Back to top"
        title="Back to top"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })}
      >
        <ArrowUp size={19} aria-hidden="true" />
      </button>
      <footer className="site-footer"><a className="footer-mark" href="#top">GK<span>.</span></a><span>DESIGNED WITH INTENTION · © {new Date().getFullYear()} KAVINKUMAR G</span><a href="#top">BACK TO TOP <ArrowUpRight size={13} /></a></footer>
    </>
  )
}

export default App