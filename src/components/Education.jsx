import React from 'react';
import { GraduationCap, Award, Calendar, CheckCircle2, Trophy, Star } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <GraduationCap size={14} />
          <span>Academic & Honors</span>
        </div>
        <h2 className="section-title">
          Education & <span className="gradient-text">Achievements</span>
        </h2>
        <p className="section-subtitle">
          Academic foundation in Computer Applications, competitive coding achievements, and national contest distinctions.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left Column: Education Credentials */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(99, 102, 241, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8'
            }}>
              <GraduationCap size={22} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc' }}>Academic Background</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.25rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.4rem'
                }}>
                  <span style={{
                    padding: '0.2rem 0.6rem',
                    background: 'rgba(56, 189, 248, 0.12)',
                    borderRadius: '6px',
                    color: '#38bdf8',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-code)'
                  }}>
                    {edu.period}
                  </span>
                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#34d399',
                    fontFamily: 'var(--font-code)'
                  }}>
                    {edu.score}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.3rem' }}>
                  {edu.degree}
                </h4>
                <div style={{ color: '#818cf8', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                  {edu.institution}
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Achievements & Certifications */}
        <div className="glass-card" style={{ padding: '2rem', borderColor: 'rgba(168, 85, 247, 0.25)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(168, 85, 247, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#c084fc'
            }}>
              <Trophy size={22} />
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f8fafc' }}>Achievements & Honors</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {ACHIEVEMENTS.map((ach, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.1rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px'
                }}
              >
                <div style={{
                  padding: '0.4rem',
                  background: 'rgba(245, 158, 11, 0.15)',
                  borderRadius: '8px',
                  color: '#f59e0b',
                  marginTop: '2px'
                }}>
                  <Star size={18} fill="#f59e0b" />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>{ach.title}</h4>
                    <span style={{
                      padding: '0.15rem 0.5rem',
                      background: 'rgba(168, 85, 247, 0.2)',
                      border: '1px solid rgba(168, 85, 247, 0.4)',
                      borderRadius: '9999px',
                      color: '#c084fc',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      fontFamily: 'var(--font-code)'
                    }}>
                      {ach.badge}
                    </span>
                  </div>
                  <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.5 }}>
                    {ach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
