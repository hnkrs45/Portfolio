import React, { useState } from 'react';
import { Cpu, Search, Sparkles, Code2, Server, Wrench, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...SKILL_CATEGORIES.map(c => c.category)];

  const filteredCategories = SKILL_CATEGORIES.map(cat => {
    if (activeCategory !== 'All' && cat.category !== activeCategory) {
      return null;
    }
    const matchingSkills = cat.skills.filter(s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (matchingSkills.length === 0) return null;
    return { ...cat, skills: matchingSkills };
  }).filter(Boolean);

  return (
    <section id="skills" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <Cpu size={14} />
          <span>Technical Expertise</span>
        </div>
        <h2 className="section-title">
          Skills & <span className="gradient-text">Tooling Ecosystem</span>
        </h2>
        <p className="section-subtitle">
          Mastery of modern frameworks, language standards, databases, and continuous delivery pipelines.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '3rem'
      }}>
        {/* Category Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.5rem 1.1rem',
                borderRadius: '9999px',
                border: '1px solid',
                borderColor: activeCategory === cat ? '#6366f1' : 'rgba(255, 255, 255, 0.1)',
                background: activeCategory === cat ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                color: activeCategory === cat ? '#38bdf8' : '#94a3b8',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div style={{
          position: 'relative',
          minWidth: '240px'
        }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search skill or tool..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.55rem 1rem 0.55rem 2.6rem',
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '9999px',
              color: '#f8fafc',
              fontSize: '0.88rem',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Skills Cards Grid */}
      <div className="grid-3">
        {filteredCategories.map((catGroup, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '2rem' }}>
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
                {catGroup.category.includes('Frontend') && <Layers size={22} />}
                {catGroup.category.includes('Backend') && <Server size={22} />}
                {catGroup.category.includes('DevOps') && <Wrench size={22} />}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>{catGroup.category}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {catGroup.skills.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.4rem',
                    fontSize: '0.9rem'
                  }}>
                    <span style={{ fontWeight: 600, color: '#e2e8f0' }}>{skill.name}</span>
                    <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.82rem', color: '#38bdf8', fontWeight: 600 }}>
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar Container */}
                  <div style={{
                    height: '7px',
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderRadius: '9999px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${skill.level}%`,
                      background: 'linear-gradient(90deg, #6366f1 0%, #38bdf8 100%)',
                      borderRadius: '9999px',
                      boxShadow: '0 0 12px rgba(56, 189, 248, 0.5)',
                      transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
