import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';

const TYPING_TITLES = [
  "Java Full Stack Developer",
  "LeetCode Knight (1906 Contest Rating)",
  "Spring Boot & React Specialist",
  "MERN Stack Engineer",
  "1000+ DSA Problems Solved"
];

export default function Hero({ onCopyEmail }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = TYPING_TITLES[titleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TYPING_TITLES.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      paddingTop: '8rem',
      paddingBottom: '4rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative'
    }}>
      {/* Ambient background glow spheres */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '10%',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)',
        filter: 'blur(50px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} className="animate-glow" />

      <div style={{
        position: 'absolute',
        top: '30%',
        right: '10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} className="animate-glow" />

      <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '920px',
          margin: '0 auto'
        }}>
          {/* Status Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.45rem 1.1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '9999px',
            color: '#34d399',
            fontSize: '0.88rem',
            fontWeight: 600,
            marginBottom: '1.75rem',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.15)'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              boxShadow: '0 0 10px #10b981',
              display: 'inline-block'
            }} />
            <span>{PERSONAL_INFO.status}</span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem'
          }}>
            Hi, I'm <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          {/* Dynamic Typewriter Subheadline */}
          <div style={{
            minHeight: '2.5rem',
            marginBottom: '1.5rem',
            fontSize: 'clamp(1.15rem, 2.8vw, 1.7rem)',
            fontWeight: 600,
            color: '#cbd5e1',
            fontFamily: 'var(--font-code)'
          }}>
            <span style={{ color: '#06b6d4' }}>&gt; </span>
            <span>{displayText}</span>
            <span style={{
              display: 'inline-block',
              width: '3px',
              height: '1.3em',
              backgroundColor: '#38bdf8',
              marginLeft: '4px',
              verticalAlign: 'middle',
              animation: 'pulseGlow 1s infinite'
            }} />
          </div>

          {/* Description */}
          <p style={{
            color: '#94a3b8',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            maxWidth: '780px',
            marginBottom: '2.5rem'
          }}>
            {PERSONAL_INFO.tagline}
          </p>

          {/* Action CTAs */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            marginBottom: '3rem'
          }}>
            <a href="#projects" className="btn-primary">
              <span>View Featured Projects</span>
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>Get in Touch</span>
            </a>
            <button onClick={onCopyEmail} className="btn-secondary" title="Copy Email">
              <Sparkles size={16} color="#38bdf8" />
              <span>Copy Email</span>
            </button>
          </div>

          {/* Social Links */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '4rem'
          }}>
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="btn-icon" title="GitHub Profile">
              <GithubIcon size={20} />
            </a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="btn-icon" title="LinkedIn Profile">
              <LinkedinIcon size={20} />
            </a>
            <a href={PERSONAL_INFO.socials.leetcode} target="_blank" rel="noreferrer" className="btn-icon" title="LeetCode Profile (1906 Knight)">
              <LeetCodeIcon size={20} />
            </a>
          </div>

          {/* Stats Bar Container */}
          <div className="glass-card" style={{
            width: '100%',
            padding: '2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}>
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div key={idx} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.6rem, 3.2vw, 2.3rem)',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #38bdf8 0%, #a855f7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  color: '#94a3b8',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  marginTop: '0.25rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .glass-card {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem 1rem !important;
            padding: 1.5rem 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
