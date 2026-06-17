import { useState, useEffect, useRef } from 'react'

const KHALIL_PHOTO = 'data:image/jpeg;base64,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'

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const num = parseInt(target)
    const step = (ts) => {
      if (!startTime) startTime = ts
      const p = Math.min((ts - startTime) / duration, 1)
      setCount(Math.floor(p * num))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

function StatCard({ num, suffix, label, inView }) {
  const c = useCounter(parseInt(num), 1800, inView)
  return (
    <div className="stat-card">
      <div className="stat-num">{isNaN(parseInt(num)) ? num : c}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function Portfolio() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [statsRef, statsInView] = useInView()
  const [heroRef, heroInView] = useInView(0.05)
  const [skillsRef, skillsInView] = useInView()
  const [projRef, projInView] = useInView()
  const [aboutRef, aboutInView] = useInView()

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 50)
      for (const id of ['home','about','skills','projects','contact'].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const skills = [
    { cat: 'Web Development', icon: '💻', color: '#3B82F6', items: [
      { name: 'HTML / CSS', pct: 95 }, { name: 'JavaScript', pct: 85 },
      { name: 'React.js', pct: 80 }, { name: 'PHP', pct: 75 },
    ]},
    { cat: 'SEO', icon: '🔍', color: '#10B981', items: [
      { name: 'On-Page SEO', pct: 95 }, { name: 'Technical SEO', pct: 88 },
      { name: 'Keyword Research', pct: 92 }, { name: 'Google Analytics', pct: 85 },
    ]},
    { cat: 'WordPress', icon: '🌐', color: '#8B5CF6', items: [
      { name: 'Theme Development', pct: 90 }, { name: 'Plugin Customization', pct: 85 },
      { name: 'WooCommerce', pct: 80 }, { name: 'Page Builders', pct: 95 },
    ]},
    { cat: 'Pinterest & Blogging', icon: '📌', color: '#EC4899', items: [
      { name: 'Pinterest Marketing', pct: 90 }, { name: 'Content Strategy', pct: 88 },
      { name: 'Blog Writing', pct: 85 }, { name: 'Affiliate Marketing', pct: 80 },
    ]},
  ]

  const projects = [
    {
      title: 'Success Lines Ltd',
      type: 'Web Development',
      color: '#F5A623',
      desc: 'Full-stack corporate website for a leading Saudi construction company. Built with React, featuring modern UI, animated sections, project portfolio, and contact system.',
      link: 'https://success-lines.vercel.app',
      tags: ['React', 'Tailwind', 'Vercel', 'Civil Construction'],
      icon: '🏗️',
    },
    {
      title: 'My Corner Home',
      type: 'WordPress & Blogging',
      color: '#EC4899',
      desc: 'Premium home decor blogging website built on WordPress. Optimized for SEO with Pinterest-driven traffic strategy, affiliate marketing, and engaging content.',
      link: 'https://mycornerhome.com/',
      tags: ['WordPress', 'SEO', 'Pinterest', 'Blogging'],
      icon: '🏠',
    },
  ]

  const navLinks = ['home', 'about', 'skills', 'projects', 'contact']

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg: #080C14; --bg2: #0D1421; --card: #111827;
          --accent: #6366F1; --accent2: #8B5CF6; --gold: #F59E0B;
          --white: #F9FAFB; --muted: #6B7280; --border: rgba(99,102,241,0.2);
          --display: 'Syne', sans-serif; --body: 'Plus Jakarta Sans', sans-serif;
          --radius: 16px; --trans: all 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        html { scroll-behavior: smooth; }
        body { background: var(--bg); color: var(--white); font-family: var(--body); overflow-x: hidden; }

        /* NAV */
        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 5vw; height: 70px; transition: var(--trans); }
        nav.scrolled { background: rgba(8,12,20,0.95); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border); }
        .logo { font-family: var(--display); font-size: 1.5rem; font-weight: 800; background: linear-gradient(135deg, #6366F1, #8B5CF6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-decoration: none; }
        .nav-links { display: flex; gap: 2rem; list-style: none; }
        .nav-links a { text-decoration: none; font-size: 0.82rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); padding-bottom: 3px; border-bottom: 2px solid transparent; transition: var(--trans); }
        .nav-links a:hover, .nav-links a.active { color: var(--white); border-color: var(--accent); }
        .nav-cta { background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 9px 22px; border-radius: 8px; font-weight: 700; font-size: 0.82rem; text-decoration: none; transition: var(--trans); }
        .nav-cta:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.35); }
        .burger { display: none; background: none; border: none; color: var(--white); font-size: 1.5rem; cursor: pointer; }
        .mobile-menu { position: fixed; top: 70px; left: 0; right: 0; z-index: 99; background: rgba(8,12,20,0.98); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border); }
        .mobile-menu a { display: block; padding: 1rem 5vw; text-decoration: none; color: var(--muted); font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.88rem; border-bottom: 1px solid rgba(255,255,255,0.04); transition: var(--trans); }
        .mobile-menu a:hover { color: var(--accent); padding-left: calc(5vw + 8px); }

        /* HERO */
        #home { min-height: 100vh; display: flex; align-items: center; padding: 100px 5vw 60px; position: relative; overflow: hidden; }
        .hero-bg { position: absolute; inset: 0; z-index: -1; }
        .hero-glow1 { position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%); top: -100px; right: -100px; }
        .hero-glow2 { position: absolute; width: 400px; height: 400px; background: radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%); bottom: 0; left: -50px; }
        .hero-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px); background-size: 50px 50px; }
        .hero-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 5rem; align-items: center; width: 100%; }
        .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(99,102,241,0.1); border: 1px solid var(--border); padding: 6px 16px; border-radius: 100px; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 1.5rem; }
        .hero-tag::before { content: ''; width: 6px; height: 6px; background: var(--accent); border-radius: 50%; animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.3} }
        h1.hero-title { font-family: var(--display); font-size: clamp(2.8rem, 5vw, 4.5rem); font-weight: 800; line-height: 1; letter-spacing: -0.02em; margin-bottom: 0.5rem; }
        h1.hero-title .grad { background: linear-gradient(135deg, #6366F1, #EC4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-sub { font-size: 1.1rem; font-weight: 600; color: var(--muted); margin-bottom: 1.25rem; }
        .hero-desc { color: var(--muted); line-height: 1.75; font-size: 0.95rem; margin-bottom: 2rem; max-width: 500px; }
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .btn-main { background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 13px 28px; border-radius: 10px; font-weight: 700; font-size: 0.88rem; text-decoration: none; transition: var(--trans); display: inline-flex; align-items: center; gap: 8px; }
        .btn-main:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.4); }
        .btn-sec { border: 1.5px solid rgba(255,255,255,0.15); color: var(--white); padding: 13px 28px; border-radius: 10px; font-weight: 600; font-size: 0.88rem; text-decoration: none; transition: var(--trans); }
        .btn-sec:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
        .hero-socials { display: flex; gap: 0.75rem; }
        .social-btn { width: 40px; height: 40px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; display: flex; align-items: center; justify-content: center; text-decoration: none; font-size: 1rem; transition: var(--trans); }
        .social-btn:hover { border-color: var(--accent); background: rgba(99,102,241,0.1); }
        .hero-photo-wrap { position: relative; display: flex; justify-content: center; }
        .hero-photo-ring { position: relative; width: 340px; height: 340px; }
        .hero-photo-ring::before { content: ''; position: absolute; inset: -3px; border-radius: 50%; background: linear-gradient(135deg, #6366F1, #EC4899, #F59E0B); animation: spin 6s linear infinite; }
        @keyframes spin { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }
        .hero-photo-inner { position: absolute; inset: 4px; border-radius: 50%; overflow: hidden; background: var(--card); }
        .hero-photo-inner img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
        .hero-badge { position: absolute; background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 10px 16px; font-size: 0.78rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }
        .hero-badge.b1 { top: 20px; right: -20px; }
        .hero-badge.b2 { bottom: 40px; left: -20px; }
        .badge-dot { width: 8px; height: 8px; border-radius: 50%; background: #10B981; animation: blink 2s infinite; }

        /* STATS */
        #stats { padding: 3rem 5vw; background: linear-gradient(135deg, #6366F1, #8B5CF6); }
        .stats-inner { max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(4,1fr); gap: 2rem; }
        .stat-card { text-align: center; }
        .stat-num { font-family: var(--display); font-size: 3rem; font-weight: 800; color: white; line-height: 1; }
        .stat-label { font-size: 0.8rem; font-weight: 600; color: rgba(255,255,255,0.7); margin-top: 4px; letter-spacing: 0.05em; text-transform: uppercase; }

        /* SECTION */
        .sec-eye { font-size: 0.7rem; font-weight: 800; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent); display: inline-block; margin-bottom: 0.75rem; }
        .sec-title { font-family: var(--display); font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 800; line-height: 1.05; }
        .sec-sub { color: var(--muted); font-size: 0.95rem; margin-top: 0.6rem; }
        .divider { width: 40px; height: 3px; background: linear-gradient(90deg, #6366F1, #8B5CF6); border-radius: 2px; margin-top: 1rem; }

        /* ABOUT */
        #about { padding: 7rem 5vw; }
        .about-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
        .about-img-wrap { position: relative; }
        .about-img { border-radius: 20px; overflow: hidden; aspect-ratio: 4/5; }
        .about-img img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
        .about-exp-badge { position: absolute; bottom: -20px; right: -20px; background: linear-gradient(135deg, #6366F1, #8B5CF6); border-radius: 16px; padding: 1.25rem 1.5rem; text-align: center; }
        .about-exp-badge .num { font-family: var(--display); font-size: 2.5rem; font-weight: 800; color: white; line-height: 1; }
        .about-exp-badge .lbl { font-size: 0.75rem; color: rgba(255,255,255,0.8); font-weight: 600; margin-top: 2px; }
        .about-right p { color: var(--muted); line-height: 1.75; margin-bottom: 1rem; font-size: 0.95rem; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.5rem 0; }
        .info-item label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); display: block; margin-bottom: 3px; }
        .info-item span { font-size: 0.9rem; color: var(--white); font-weight: 500; }
        .cert-pills { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.5rem; }
        .cert-pill { background: rgba(99,102,241,0.1); border: 1px solid var(--border); color: var(--accent); font-size: 0.75rem; font-weight: 700; padding: 6px 14px; border-radius: 100px; letter-spacing: 0.05em; }

        /* SKILLS */
        #skills { padding: 7rem 5vw; background: var(--bg2); }
        .skills-grid { max-width: 1200px; margin: 3rem auto 0; display: grid; grid-template-columns: repeat(2,1fr); gap: 2rem; }
        .skill-card { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: var(--radius); padding: 2rem; transition: var(--trans); }
        .skill-card:hover { border-color: var(--border); transform: translateY(-3px); }
        .skill-card-head { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
        .skill-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; }
        .skill-card h3 { font-family: var(--display); font-size: 1.1rem; font-weight: 800; }
        .skill-bar-wrap { margin-bottom: 1rem; }
        .skill-bar-label { display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--muted); margin-bottom: 6px; }
        .skill-bar-label span:last-child { color: var(--white); font-weight: 600; }
        .skill-bar-bg { height: 6px; background: rgba(255,255,255,0.06); border-radius: 3px; overflow: hidden; }
        .skill-bar-fill { height: 100%; border-radius: 3px; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }

        /* PROJECTS */
        #projects { padding: 7rem 5vw; }
        .projects-grid { max-width: 1200px; margin: 3rem auto 0; display: grid; grid-template-columns: repeat(2,1fr); gap: 2rem; }
        .proj-card { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: var(--radius); padding: 2.25rem; transition: var(--trans); position: relative; overflow: hidden; }
        .proj-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; opacity: 0; transition: var(--trans); }
        .proj-card:hover { border-color: var(--border); transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
        .proj-card:hover::before { opacity: 1; }
        .proj-emoji { font-size: 2.5rem; margin-bottom: 1rem; }
        .proj-type { display: inline-block; font-size: 0.7rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; padding: 4px 12px; border-radius: 100px; margin-bottom: 1rem; }
        .proj-card h3 { font-family: var(--display); font-size: 1.4rem; font-weight: 800; margin-bottom: 0.75rem; }
        .proj-card p { color: var(--muted); font-size: 0.88rem; line-height: 1.65; margin-bottom: 1.25rem; }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .proj-tag { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 0.73rem; color: var(--muted); padding: 4px 10px; border-radius: 6px; }
        .proj-link { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85rem; font-weight: 700; text-decoration: none; transition: var(--trans); }
        .proj-link:hover { gap: 10px; }

        /* CONTACT */
        #contact { padding: 7rem 5vw; background: var(--bg2); }
        .contact-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.3fr; gap: 5rem; align-items: start; }
        .contact-left p { color: var(--muted); line-height: 1.75; margin: 1rem 0 2rem; font-size: 0.95rem; }
        .contact-info-item { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; }
        .ci-icon { width: 42px; height: 42px; flex-shrink: 0; background: rgba(99,102,241,0.1); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1rem; }
        .ci-icon a { text-decoration: none; }
        .contact-info-item h4 { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 2px; }
        .contact-info-item a, .contact-info-item p { color: var(--muted); font-size: 0.88rem; text-decoration: none; margin: 0; }
        .contact-info-item a:hover { color: var(--accent); }
        .contact-form { display: flex; flex-direction: column; gap: 1rem; }
        .fg { display: flex; flex-direction: column; gap: 6px; }
        .fg label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
        .fg input, .fg textarea { background: var(--card); border: 1px solid rgba(255,255,255,0.07); border-radius: 10px; padding: 12px 16px; color: var(--white); font-family: var(--body); font-size: 0.9rem; outline: none; transition: var(--trans); resize: none; }
        .fg input:focus, .fg textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(99,102,241,0.12); }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .submit-btn { background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; padding: 14px; border-radius: 10px; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; transition: var(--trans); }
        .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.4); }
        .success-msg { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); border-radius: 10px; padding: 1rem 1.5rem; color: #6EE7B7; font-size: 0.9rem; font-weight: 600; }

        /* FOOTER */
        footer { background: #04060C; padding: 2.5rem 5vw; border-top: 1px solid rgba(255,255,255,0.04); text-align: center; }
        footer p { color: var(--muted); font-size: 0.82rem; }
        footer span { color: var(--accent); }

        /* ANIMATIONS */
        .fade-up { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.visible { opacity: 1; transform: none; }
        .fade-up:nth-child(2){transition-delay:0.1s}
        .fade-up:nth-child(3){transition-delay:0.2s}
        .fade-up:nth-child(4){transition-delay:0.3s}

        /* RESPONSIVE */
        @media(max-width:900px){
          .nav-links,.nav-cta{display:none}
          .burger{display:block}
          .hero-inner,.about-inner,.contact-inner{grid-template-columns:1fr;gap:3rem}
          .skills-grid,.projects-grid{grid-template-columns:1fr}
          .stats-inner{grid-template-columns:repeat(2,1fr)}
          .hero-photo-ring{width:260px;height:260px}
          .hero-photo-wrap{justify-content:center}
          .form-row{grid-template-columns:1fr}
          .info-grid{grid-template-columns:1fr}
          .hero-badge.b1{right:0}
          .hero-badge.b2{left:0}
        }
        @media(max-width:500px){
          .stats-inner{grid-template-columns:repeat(2,1fr)}
          .hero-btns{flex-direction:column}
          .about-exp-badge{right:10px;bottom:-10px}
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="logo">KR.</a>
        <ul className="nav-links">
          {navLinks.map(l => <li key={l}><a href={`#${l}`} className={active === l ? 'active' : ''}>{l.charAt(0).toUpperCase()+l.slice(1)}</a></li>)}
        </ul>
        <a href="#contact" className="nav-cta">Hire Me</a>
        <button className="burger" onClick={() => setMenu(m => !m)}>{menu ? '✕' : '☰'}</button>
      </nav>
      {menu && (
        <div className="mobile-menu">
          {navLinks.map(l => <a key={l} href={`#${l}`} onClick={() => setMenu(false)}>{l.charAt(0).toUpperCase()+l.slice(1)}</a>)}
          <a href="#contact" onClick={() => setMenu(false)} style={{color:'var(--accent)'}}>Hire Me →</a>
        </div>
      )}

      {/* HERO */}
      <section id="home" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-glow1"/><div className="hero-glow2"/><div className="hero-grid-bg"/>
        </div>
        <div className="hero-inner">
          <div className={`fade-up ${heroInView?'visible':''}`}>
            <div className="hero-tag">Available for Work</div>
            <h1 className="hero-title">Khalil ur<br/><span className="grad">Rehman</span></h1>
            <p className="hero-sub">Web Developer · SEO Expert · WordPress Specialist</p>
            <p className="hero-desc">5+ years crafting high-performance websites, driving organic traffic through SEO, and building scalable WordPress solutions for businesses across Saudi Arabia and beyond.</p>
            <div className="hero-btns">
              <a href="#projects" className="btn-main">View My Work →</a>
              <a href="#contact" className="btn-sec">Get In Touch</a>
            </div>
            <div className="hero-socials">
              <a href="https://www.linkedin.com/in/khalil-ur-rehman-58a3481aa" target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">in</a>
              <a href="mailto:khalilsuccesslines@gmail.com" className="social-btn" title="Email">✉</a>
              <a href="https://wa.me/966530135312" target="_blank" rel="noreferrer" className="social-btn" title="WhatsApp">💬</a>
            </div>
          </div>
          <div className={`hero-photo-wrap fade-up ${heroInView?'visible':''}`} style={{transitionDelay:'0.2s'}}>
            <div className="hero-photo-ring">
              <div className="hero-photo-inner">
                <img src={KHALIL_PHOTO} alt="Khalil ur Rehman" />
              </div>
            </div>
            <div className="hero-badge b1">
              <span>🏆</span><span>5+ Years Exp.</span>
            </div>
            <div className="hero-badge b2">
              <div className="badge-dot"/><span>Open to Work</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" ref={statsRef}>
        <div className="stats-inner">
          <StatCard num="5" suffix="+" label="Years Experience" inView={statsInView}/>
          <StatCard num="50" suffix="+" label="Projects Done" inView={statsInView}/>
          <StatCard num="30" suffix="+" label="Happy Clients" inView={statsInView}/>
          <StatCard num="100" suffix="%" label="Satisfaction Rate" inView={statsInView}/>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" ref={aboutRef}>
        <div className="about-inner">
          <div className={`about-img-wrap fade-up ${aboutInView?'visible':''}`}>
            <div className="about-img">
              <img src={KHALIL_PHOTO} alt="Khalil ur Rehman"/>
            </div>
            <div className="about-exp-badge">
              <div className="num">5+</div>
              <div className="lbl">Years of<br/>Excellence</div>
            </div>
          </div>
          <div className={`fade-up ${aboutInView?'visible':''}`} style={{transitionDelay:'0.2s'}}>
            <div className="sec-eye">About Me</div>
            <h2 className="sec-title">Passionate Web Developer & Digital Marketing Expert</h2>
            <div className="divider" style={{marginBottom:'1.5rem'}}/>
            <p>I'm Khalil ur Rehman, a versatile digital professional based in Saudi Arabia with 5+ years of experience in web development, SEO, and WordPress. I help businesses establish a strong online presence and drive measurable results.</p>
            <p>My expertise spans full-stack web development, technical SEO, Pinterest marketing, and content strategy — giving clients a complete digital solution under one roof.</p>
            <div className="info-grid">
              <div className="info-item"><label>Name</label><span>Khalil ur Rehman</span></div>
              <div className="info-item"><label>Experience</label><span>5+ Years</span></div>
              <div className="info-item"><label>Location</label><span>Saudi Arabia 🇸🇦</span></div>
              <div className="info-item"><label>Email</label><span>khalilsuccesslines@gmail.com</span></div>
            </div>
            <div className="cert-pills">
              {['Web Development','SEO Expert','WordPress','Pinterest Marketing','React.js','Content Strategy'].map((c,i) => <span key={i} className="cert-pill">{c}</span>)}
            </div>
            <div style={{marginTop:'2rem',display:'flex',gap:'1rem',flexWrap:'wrap'}}>
              <a href="#contact" className="btn-main">Hire Me →</a>
              <a href="https://wa.me/966530135312" target="_blank" rel="noreferrer" className="btn-sec">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" ref={skillsRef}>
        <div style={{maxWidth:'1200px',margin:'0 auto',textAlign:'center'}}>
          <div className={`fade-up ${skillsInView?'visible':''}`}>
            <div className="sec-eye">Expertise</div>
            <h2 className="sec-title">Skills & Technologies</h2>
            <div className="divider" style={{margin:'1rem auto'}}/>
            <p className="sec-sub">Comprehensive skill set across web development, SEO, and digital marketing</p>
          </div>
        </div>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div key={i} className={`skill-card fade-up ${skillsInView?'visible':''}`}>
              <div className="skill-card-head">
                <div className="skill-icon" style={{background:`${s.color}20`}}>{s.icon}</div>
                <h3>{s.cat}</h3>
              </div>
              {s.items.map((item, j) => (
                <div key={j} className="skill-bar-wrap">
                  <div className="skill-bar-label"><span>{item.name}</span><span>{item.pct}%</span></div>
                  <div className="skill-bar-bg">
                    <div className="skill-bar-fill" style={{width: skillsInView ? `${item.pct}%` : '0%', background: `linear-gradient(90deg, ${s.color}, ${s.color}aa)`}}/>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" ref={projRef}>
        <div style={{maxWidth:'1200px',margin:'0 auto',textAlign:'center'}}>
          <div className={`fade-up ${projInView?'visible':''}`}>
            <div className="sec-eye">Portfolio</div>
            <h2 className="sec-title">Featured Projects</h2>
            <div className="divider" style={{margin:'1rem auto'}}/>
            <p className="sec-sub">Real projects, real results</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={i} className={`proj-card fade-up ${projInView?'visible':''}`} style={{'--pc':p.color}}>
              <style>{`.proj-card:nth-child(${i+1})::before{background:linear-gradient(90deg,${p.color},${p.color}88)}`}</style>
              <div className="proj-emoji">{p.icon}</div>
              <div className="proj-type" style={{background:`${p.color}18`,color:p.color}}>{p.type}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="proj-tags">{p.tags.map((t,j)=><span key={j} className="proj-tag">{t}</span>)}</div>
              <a href={p.link} target="_blank" rel="noreferrer" className="proj-link" style={{color:p.color}}>Visit Live Site →</a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <div className="contact-left">
            <div className="sec-eye">Contact</div>
            <h2 className="sec-title">Let's Work Together</h2>
            <div className="divider"/>
            <p>Have a project in mind? Need SEO help or a stunning website? I'm just a message away. Let's build something great!</p>
            <div className="contact-info-item">
              <div className="ci-icon">✉</div>
              <div><h4>Email</h4><a href="mailto:khalilsuccesslines@gmail.com">khalilsuccesslines@gmail.com</a></div>
            </div>
            <div className="contact-info-item">
              <div className="ci-icon">💬</div>
              <div><h4>WhatsApp</h4><a href="https://wa.me/966530135312" target="_blank" rel="noreferrer">+966 530 135 312</a></div>
            </div>
            <div className="contact-info-item">
              <div className="ci-icon">in</div>
              <div><h4>LinkedIn</h4><a href="https://www.linkedin.com/in/khalil-ur-rehman-58a3481aa" target="_blank" rel="noreferrer">Khalil ur Rehman</a></div>
            </div>
            <div className="contact-info-item">
              <div className="ci-icon">📍</div>
              <div><h4>Location</h4><p>Saudi Arabia 🇸🇦</p></div>
            </div>
          </div>
          <div>
            {sent ? (
              <div className="success-msg">✅ Message sent! I'll get back to you within 24 hours.</div>
            ) : (
              <div className="contact-form">
                <div className="form-row">
                  <div className="fg"><label>Your Name</label><input type="text" placeholder="Ahmed Ali" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
                  <div className="fg"><label>Email Address</label><input type="email" placeholder="ahmed@email.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></div>
                </div>
                <div className="fg"><label>Your Message</label><textarea rows="6" placeholder="Tell me about your project..." value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))}/></div>
                <button className="submit-btn" onClick={()=>{setSent(true)}}>Send Message →</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 <span>Khalil ur Rehman</span>. All rights reserved. Built with ❤️ in Saudi Arabia 🇸🇦</p>
      </footer>
    </>
  )
}