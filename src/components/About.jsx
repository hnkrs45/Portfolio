import React, { useState } from 'react';
import { User, Heart, Sparkles, Copy, Check, FileCode, CheckCircle2, ShieldCheck, Cpu, Trophy } from 'lucide-react';
import { PERSONAL_INFO, CODE_SNIPPET } from '../data/portfolioData';

export default function About({ onCopy }) {
  const [activeTab, setActiveTab] = useState('background');
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopiedCode(true);
    if (onCopy) onCopy("Code snippet copied to clipboard!");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="about" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <User size={14} />
          <span>About Me</span>
        </div>
        <h2 className="section-title">
          Building Scalable & <span className="gradient-text">Production-Grade Software</span>
        </h2>
        <p className="section-subtitle">
          Master of Computer Applications student, LeetCode Knight, and full-stack software developer.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'stretch' }}>
        {/* Left Column: Interactive Tabbed Bio */}
        <div className="glass-card" style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column' }}>
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            {[
              { id: 'background', label: 'Background', icon: User },
              { id: 'philosophy', label: 'Problem Solving', icon: Trophy },
              { id: 'services', label: 'Specializations', icon: Sparkles }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: isActive ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    color: isActive ? '#38bdf8' : '#94a3b8',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {activeTab === 'background' && (
              <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem', color: '#f8fafc' }}>
                  MCA Student at C-DAC Noida (CGPA: 8.62)
                </h3>
                <p style={{ color: '#cbd5e1', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                  {PERSONAL_INFO.bio}
                </p>
                <p style={{ color: '#94a3b8', lineHeight: 1.8 }}>
                  Fast learner comfortable picking up new languages, frameworks, and cloud platforms. Seeking a Software Developer role to build scalable, production-grade applications.
                </p>
              </div>
            )}

            {activeTab === 'philosophy' && (
              <div style={{ animation: 'fadeIn 0.3s ease-out', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '8px', color: '#f59e0b' }}>
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h4 style={{ color: '#f8fafc', fontWeight: 600, marginBottom: '0.25rem' }}>LeetCode Knight (1906 Rating)</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>Solved over 1000+ Data Structures and Algorithms problems across arrays, trees, graphs, dynamic programming, and hash maps.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.5rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '8px', color: '#38bdf8' }}>
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 style={{ color: '#f8fafc', fontWeight: 600, marginBottom: '0.25rem' }}>Clean OOP & Design Principles</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>Applying solid object-oriented principles, modular service layers, repository patterns, and stateless JWT authorization.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', color: '#34d399' }}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 style={{ color: '#f8fafc', fontWeight: 600, marginBottom: '0.25rem' }}>IIT Madras Contest Finalist</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>Finalist at Shaastra Programming Contest (IIT Madras) and participant in university debug arenas.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div style={{ animation: 'fadeIn 0.3s ease-out', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { title: "Java / Spring Boot", desc: "Building enterprise Spring Boot 3 REST APIs with JWT & JPA." },
                  { title: "React & MERN Stack", desc: "Developing fast, responsive SPAs with React 19, Node & Express." },
                  { title: "SQL & NoSQL DBs", desc: "Designing relational MySQL schema and MongoDB document collections." },
                  { title: "Docker & OpenAPI", desc: "API documentation with Swagger UI & multi-stage Docker builds." }
                ].map((srv, idx) => (
                  <div key={idx} style={{
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '10px'
                  }}>
                    <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.3rem' }}>{srv.title}</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>{srv.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: VS Code Editor Showcase */}
        <div className="glass-card" style={{
          padding: 0,
          overflow: 'hidden',
          borderColor: 'rgba(99, 102, 241, 0.25)',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Window Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1.25rem',
            background: 'rgba(15, 23, 42, 0.9)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#94a3b8',
              fontSize: '0.82rem',
              fontFamily: 'var(--font-code)',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '0.2rem 0.75rem',
              borderRadius: '6px'
            }}>
              <FileCode size={14} color="#38bdf8" />
              <span>HaquenawazResume.ts</span>
            </div>

            <button
              onClick={handleCopyCode}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                background: 'none',
                border: 'none',
                color: copiedCode ? '#34d399' : '#94a3b8',
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {copiedCode ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedCode ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          {/* Editor Body */}
          <div style={{
            padding: '1.25rem',
            background: '#0a0d14',
            fontFamily: 'var(--font-code)',
            fontSize: '0.88rem',
            lineHeight: 1.65,
            flex: 1,
            overflowX: 'auto'
          }}>
            <pre style={{ margin: 0, color: '#e2e8f0' }}>
              <code>
                <span style={{ color: '#64748b' }}>// Developer Resume Configuration</span>{'\n'}
                <span style={{ color: '#c084fc' }}>const</span> <span style={{ color: '#38bdf8' }}>developer</span> = {'{\n'}
                {'  '}<span style={{ color: '#f472b6' }}>name</span>: <span style={{ color: '#34d399' }}>"{PERSONAL_INFO.name}"</span>,{'\n'}
                {'  '}<span style={{ color: '#f472b6' }}>title</span>: <span style={{ color: '#34d399' }}>"Java Full Stack & MERN Developer"</span>,{'\n'}
                {'  '}<span style={{ color: '#f472b6' }}>education</span>: <span style={{ color: '#34d399' }}>"MCA @ C-DAC Noida (CGPA: 8.62)"</span>,{'\n'}
                {'  '}<span style={{ color: '#f472b6' }}>leetCodeRank</span>: <span style={{ color: '#34d399' }}>"LeetCode Knight (1000+ Solved, Rating: 1906)"</span>,{'\n'}
                {'  '}<span style={{ color: '#f472b6' }}>primaryStack</span>: [<span style={{ color: '#34d399' }}>"Java 17"</span>, <span style={{ color: '#34d399' }}>"Spring Boot 3"</span>, <span style={{ color: '#34d399' }}>"React 19"</span>, <span style={{ color: '#34d399' }}>"MySQL"</span>, <span style={{ color: '#34d399' }}>"Docker"</span>],{'\n'}
                {'  '}<span style={{ color: '#f472b6' }}>location</span>: <span style={{ color: '#34d399' }}>"{PERSONAL_INFO.location}"</span>,{'\n'}
                {'\n'}
                {'  '}<span style={{ color: '#818cf8' }}>getProfileSummary</span>: <span style={{ color: '#c084fc' }}>function</span>() {'{\n'}
                {'    '}<span style={{ color: '#c084fc' }}>return</span> <span style={{ color: '#34d399' }}>\`Building production-grade applications with Java Spring Boot and React.\`</span>;{'\n'}
                {'  '}{'}\n'}
                {'}'};{'\n\n'}
                <span style={{ color: '#38bdf8' }}>console</span>.<span style={{ color: '#818cf8' }}>log</span>(<span style={{ color: '#38bdf8' }}>developer</span>.<span style={{ color: '#818cf8' }}>getProfileSummary</span>());
              </code>
            </pre>
          </div>

          {/* Editor Status Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.4rem 1rem',
            background: '#07090e',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            fontSize: '0.78rem',
            color: '#64748b',
            fontFamily: 'var(--font-code)'
          }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <span>Java / TypeScript</span>
              <span>UTF-8</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', color: '#10b981' }}>
              <span>● Prettier: Active</span>
              <span>Ln 18, Col 42</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
