import React, { useState } from 'react';
import { FolderGit2, Search, ExternalLink, Star, Eye, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Full Stack', 'Frontend', 'UI/UX', 'AI & Cloud', 'Mobile'];

  const filteredProjects = PROJECTS.filter(project => {
    const matchesFilter = activeFilter === 'All' || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <FolderGit2 size={14} />
          <span>Featured Works</span>
        </div>
        <h2 className="section-title">
          Selected <span className="gradient-text">Projects & Case Studies</span>
        </h2>
        <p className="section-subtitle">
          Explore recent web applications, design systems, and open-source software built for production.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '3rem'
      }}>
        {/* Category Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: '0.55rem 1.2rem',
                borderRadius: '9999px',
                border: '1px solid',
                borderColor: activeFilter === cat ? '#38bdf8' : 'rgba(255, 255, 255, 0.08)',
                background: activeFilter === cat ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                color: activeFilter === cat ? '#38bdf8' : '#94a3b8',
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

        {/* Search */}
        <div style={{ position: 'relative', minWidth: '240px' }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

      {/* Projects Grid */}
      <div className="grid-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card"
            style={{
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'pointer',
              position: 'relative'
            }}
            onClick={() => onSelectProject(project)}
          >
            {/* Project Cover Image */}
            <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                className="project-card-img"
              />
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                padding: '0.3rem 0.75rem',
                background: 'rgba(7, 9, 14, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '9999px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#38bdf8',
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase'
              }}>
                {project.category}
              </div>

              {/* Hover overlay with button */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(7, 9, 14, 0.7)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                transition: 'var(--transition-smooth)'
              }} className="project-card-overlay">
                <span className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                  <Eye size={16} />
                  <span>View Details</span>
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {project.title}
                </h3>
                <ArrowUpRight size={18} color="#94a3b8" />
              </div>

              <p style={{
                color: '#94a3b8',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                marginBottom: '1.25rem',
                flex: 1
              }}>
                {project.description}
              </p>

              {/* Tags */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '1.25rem'
              }}>
                {project.tags.slice(0, 4).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      padding: '0.2rem 0.6rem',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '6px',
                      color: '#cbd5e1',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-code)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer Links */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '0.85rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                fontSize: '0.82rem',
                color: '#64748b'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Star size={14} color="#f59e0b" fill="#f59e0b" />
                  <span>{project.stars}</span>
                </span>
                <span style={{ color: '#38bdf8', fontWeight: 600 }}>Explore case study →</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .glass-card:hover .project-card-img {
          transform: scale(1.06);
        }
        .glass-card:hover .project-card-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
