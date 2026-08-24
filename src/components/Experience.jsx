import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <section id="experience" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <Briefcase size={14} />
          <span>Career Journey</span>
        </div>
        <h2 className="section-title">
          Work Experience & <span className="gradient-text">Milestones</span>
        </h2>
        <p className="section-subtitle">
          Track record of delivering software products across tech startups, agencies, and cloud software platforms.
        </p>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        {/* Timeline Vertical Line */}
        <div style={{
          position: 'absolute',
          left: '28px',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, #6366f1 0%, #06b6d4 50%, rgba(255, 255, 255, 0.05) 100%)'
        }} className="timeline-line" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div key={idx} style={{ position: 'relative', paddingLeft: '4rem' }} className="timeline-item">
                {/* Node Dot */}
                <div style={{
                  position: 'absolute',
                  left: '17px',
                  top: '1.25rem',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: isExpanded ? '#38bdf8' : '#0f172a',
                  border: '3px solid #6366f1',
                  boxShadow: isExpanded ? '0 0 15px #38bdf8' : 'none',
                  transition: 'var(--transition-smooth)',
                  zIndex: 2
                }} />

                {/* Experience Glass Card */}
                <div
                  className="glass-card"
                  style={{
                    padding: '1.75rem',
                    cursor: 'pointer',
                    borderColor: isExpanded ? 'rgba(56, 189, 248, 0.4)' : 'var(--border-glass)'
                  }}
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                >
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '0.75rem'
                  }}>
                    <div>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.2rem 0.65rem',
                        background: 'rgba(99, 102, 241, 0.15)',
                        borderRadius: '6px',
                        color: '#818cf8',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        fontFamily: 'var(--font-code)',
                        marginBottom: '0.4rem'
                      }}>
                        <Calendar size={12} />
                        <span>{exp.period}</span>
                      </span>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
                        {exp.role}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#38bdf8', fontWeight: 600, fontSize: '0.92rem', marginTop: '0.2rem' }}>
                        <span>{exp.company}</span>
                        <span style={{ color: '#64748b' }}>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#94a3b8', fontSize: '0.85rem' }}>
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <div style={{
                      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      color: '#94a3b8'
                    }}>
                      <ChevronRight size={22} />
                    </div>
                  </div>

                  <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {exp.description}
                  </p>

                  {/* Achievements Breakdown */}
                  {isExpanded && (
                    <div style={{
                      marginTop: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      animation: 'fadeIn 0.3s ease-out'
                    }}>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.75rem' }}>
                        Key Impact & Deliverables:
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
                        {exp.achievements.map((ach, aIdx) => (
                          <div key={aIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                            <CheckCircle2 size={16} color="#34d399" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.5 }}>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          padding: '0.2rem 0.6rem',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          borderRadius: '6px',
                          color: '#94a3b8',
                          fontSize: '0.78rem',
                          fontFamily: 'var(--font-code)'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-line {
            left: 14px !important;
          }
          .timeline-item {
            padding-left: 2.5rem !important;
          }
          .timeline-item > div:first-child {
            left: 3px !important;
          }
        }
      `}</style>
    </section>
  );
}
