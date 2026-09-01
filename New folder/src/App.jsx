import kudasLogo from './assets/kudas.jpeg'
import cygnosisLogo from './assets/cygnosis.jpeg'
import logo from './assets/logo.jpeg'
import { useEffect, useState } from 'react'
import './App.css'

const Icon = ({ children, className = 'icon' }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
const Bolt = ({ className }) => <Icon className={className}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></Icon>

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Services', '#services'], ['Why RYZE', '#why-ryze'], ['Process', '#process']]

  return <nav className="navbar" id="navbar">
    <div className="nav-inner">
      <a href="#" className="logo img">
        <img src={logo} alt="RYZE Branding House" 
         style={{ width: '100px', height: 'auto' }}/>
      </a>

      <div className="desktop-menu">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        <a href="#ai-lab" className="ai-link"><Bolt />AI Lab</a>
        <a href="#contact" className="btn-neon nav-cta">Let's Talk</a>
      </div>

      <button
        className="mobile-menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <Icon className="menu-icon">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </Icon>
      </button>
    </div>

    <div className={`mobile-menu ${open ? 'open' : ''}`}>
      {links.map(([label, href]) =>
        <a key={label} href={href} onClick={() => setOpen(false)}>
          {label}
        </a>
      )}

      <a href="#ai-lab" className="ai-link" onClick={() => setOpen(false)}>
        <Bolt />AI Lab
      </a>

      <a href="#contact" className="btn-neon" onClick={() => setOpen(false)}>
        Let's Talk
      </a>
    </div>
  </nav>
}
function Hero() { return <section className="hero-section"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow">Marketing for the next generation</div><h1>Your brand <br />is not <span className="dead">dead</span>.<br /><span className="glitch-wrapper"><span className="glitch-text" data-text="It just needs to RYZE.">It just needs to RYZE.</span></span></h1><p>Scroll-stopping content, bold campaigns, and digital presence built for attention. We don't do boring.</p><div className="hero-actions"><a href="#contact" className="btn-neon">Start your glow-up</a><a href="#work" className="btn-secondary">See our work</a></div></div><div className="hero-art"><div className="ring ring-one" /><div className="ring ring-two" /><div className="fake-card card-top"><div className="placeholder-image" /><div className="line long" /><div className="line short" /></div><div className="fake-card card-bottom"><div className="profile"><div className="avatar" /><div><div className="line" /><div className="line tiny" /></div></div><div className="large-placeholder" /></div><div className="central-glow" /></div></div><div className="scroll-indicator"><span>Scroll</span><Icon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></Icon></div></section> }

const services = [['Brand Identity', 'Logos, colors, and voices that don\'t look like they were made in 2010. We build aesthetics that pop on every feed.'], ['Social Media', 'Community management and growth strategies. We turn passive followers into active cult-like fans of your brand.'], ['Reels & Content', 'Short-form video is king. We shoot, edit, and post TikToks and Reels designed specifically for the FYP.'], ['Meta Ads', "Paid campaigns that don't feel like ads. We optimize for conversions while keeping the creative native to the platform."], ['Website Design', 'High-converting landing pages and e-commerce sites. Fast, responsive, and visually striking (like this one).'], ['Full Brand Glow-Up', 'The whole package. Strategy, identity, content, and launch. We tear down the old and build the new standard for your niche.']]
const serviceIcons = [<path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />, <path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />, <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />, <><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></>, <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />, <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />]
function Services() { return <section id="services" className="band fade-in-section"><div className="container"><div className="section-heading"><div className="eyebrow">Our Arsenal</div><h2>Digital dominance, delivered.</h2></div><div className="service-grid">{services.map(([title, text], i) => <div className={`service-card ${i === 5 ? 'featured' : ''}`} key={title}>{i === 5 && <div className="popular">Most Popular</div>}<div className="service-icon"><Icon>{serviceIcons[i]}</Icon></div><h3>{title}</h3><p>{text}</p></div>)}</div></div></section> }

function About() { return <section id="about" className="section fade-in-section"><div className="container about-grid"><div><div className="eyebrow">About Us</div><h2>We are <em>not</em> a regular agency.</h2><p>Traditional marketing is dead. Consumers swipe past ads in milliseconds. To win today, your brand needs to be culture, not just a participant in it.</p><p>RYZE is a collective of digital natives, creators, and strategists. We don't just understand the algorithm; we speak the language. We build brands that people actually want to engage with, talk about, and share.</p><div className="stats"><div><strong>300%</strong><span>Avg Engagement Boost</span></div><div><strong>50M+</strong><span>Organic Views Generated</span></div></div></div><div className="built-different"><div className="oversized boring-word">BORING</div><div className="oversized basic-word">BASIC</div><div className="built-content"><Bolt className="bolt-large" /><strong>Built Different</strong></div></div></div></section> }
function WhyRyze() { return <section id="why-ryze" className="why section fade-in-section"><div className="container"><h2>Because<br /><span>boring</span><br />does not convert.</h2><div className="vertical-line" /></div></section> }
function Process() { const steps = [['01', 'Decode', 'We audit your current state, analyze competitors, and find the cultural white space your brand needs to own.'], ['02', 'Create', 'Moodboards become reality. We design the assets, shoot the content, and write the copy that stops the scroll.'], ['03', 'Launch', 'Strategic deployment across platforms. We hit publish, monitor the algorithm, and optimize in real-time.'], ['↗', 'RYZE', 'Watch the metrics climb. We review the data, scale what works, and keep your brand at the top.']]; return <section id="process" className="band process fade-in-section"><div className="container"><div className="section-heading"><div className="eyebrow">How We Work</div><h2>The Blueprint to Relevance.</h2></div><div className="process-grid">{steps.map(([number, title, text], i) => <div className={`process-step ${i === 3 ? 'final' : ''}`} key={title}><div className="step-number">{number}</div><h3>{title}</h3><p>{text}</p></div>)}</div></div></section> }

function AiLab() { const [input, setInput] = useState(''); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null); const roast = () => { if (!input.trim()) return; setLoading(true); setResult(null); window.setTimeout(() => { setResult({ roast: 'This pitch is giving corporate beige. It says everything and somehow means absolutely nothing.', glowUp: `${input.trim()} but make it impossible to ignore. Built for people who move fast, think loud, and refuse to settle for basic.` }); setLoading(false) }, 900) }; return <section id="ai-lab" className="ai-lab fade-in-section"><div className="container narrow"><div className="section-heading"><div className="ai-pill"><Bolt />Powered by Gemini AI</div><h2>Roast & <span>Rewrite.</span></h2><p>Drop your current, boring corporate brand description below. Our AI Strategist will ruthlessly roast it, then rebuild it into a viral, Gen-Z ready pitch.</p></div><div className="ai-panel"><label htmlFor="ai-brand-input">Your Current Brand Pitch (Be honest, it's basic):</label><textarea id="ai-brand-input" rows="3" value={input} onChange={e => setInput(e.target.value)} placeholder="e.g. We provide B2B SaaS solutions for synergistic enterprise workflows..." /><button className="btn-neon ai-button" onClick={roast} disabled={loading}>Roast My Brand <Icon><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></Icon></button>{loading && <div className="loading"><div className="spinner" /><p>Consulting the algorithm...</p></div>}{result && <div className="results"><div className="result roast"><h3>The Roast</h3><p>"{result.roast}"</p></div><div className="result glow"><h3>The Glow-Up</h3><p>{result.glowUp}</p></div></div>}</div></div></section> }

const projects = [['Midnight Drop Series', 'E-Commerce', 'Campaign', 'A multi-platform streetwear launch that broke the client\'s Shopify store in 14 minutes.', 'photo-1557804506-669a67965ba0'], ['Nova Protocol', 'Web3 App', 'Identity', 'Stripping away the tech jargon for a sleek, consumer-ready crypto brand identity and UI.', 'photo-1618005182384-a83a8bd57fbe'], ['Liquid Hype', 'F&B', 'TikTok', 'An absurd, surreal TikTok campaign for an energy drink that generated 12M organic views.', 'photo-1541701494587-cb58502866ab']]
 
function Portfolio() {
  return (
    <section id="work" className="section fade-in-section">
      <div className="container">

        <div className="portfolio-heading">
          <div>
            <div className="eyebrow">The Proof</div>
            <h2>Selected Work.</h2>
          </div>

          <a href="#work">
            View Full Archive <span>→</span>
          </a>
        </div>

        <div className="portfolio-grid">

          {/* KUDAS */}
          <div className="portfolio-card">
            <img
              src={kudasLogo}
              alt="KUDAS Pipes & Fittings"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                background: '#fff',
                display: 'block'
              }}
            />
          </div>

          {/* CYGNOSIS */}
          <div className="portfolio-card">
            <img
              src={cygnosisLogo}
              alt="Cygnosis"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                background: '#fff',
                display: 'block'
              }}
            />
          </div>

        </div>
      </div>
    </section>
  )
}
  function Contact() { const [sent, setSent] = useState(false); return <section id="contact" className="contact section fade-in-section"><div className="container narrow"><div className="contact-panel">{sent ? <div className="success"><div className="success-icon">✓</div><h2>Brief received.</h2><p>The RYZE team is entering strategy mode.</p><button onClick={() => setSent(false)}>Send another</button></div> : <><div className="section-heading"><h2>Ready to <span>disrupt?</span></h2><p>Fill out the brief. If it sounds interesting, we'll hit you up.</p></div><form onSubmit={e => { e.preventDefault(); setSent(true) }}><label>What should we call the main character? (Your Name/Brand)<input required placeholder="e.g. Creator Co." /></label><label>Drop your WhatsApp or Email. <small>No spam, only strategy.</small><input required placeholder="+1 234 567 8900 or you@brand.com" /></label><label>What's the vibe? (Project Details)<textarea rows="4" required placeholder="Tell us what's broken and how we can fix it..." /></label><button className="btn-neon" type="submit">Send the brief 🚀</button></form></>}</div></div></section> }
  function Footer() { return <footer><div className="container footer-inner"><div><a href="#" className="logo">RYZE<span>.</span></a><p>Built for brands that refuse to look basic.</p></div><div className="socials"><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="TikTok">♪</a><a href="#" aria-label="LinkedIn">in</a></div></div><div className="copyright">© {new Date().getFullYear()} RYZE Branding House. All rights reserved.</div></footer> }

function App() { useEffect(() => { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: .15 }); document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el)); return () => observer.disconnect() }, []); return <><div className="bg-noise" /><div className="bg-glow-1" /><Navbar /><Hero /><About /><Services /><WhyRyze /><Process /><AiLab /><Portfolio /><Contact /><Footer /></> }

export default App
