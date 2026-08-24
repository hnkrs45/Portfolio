import React, { useState } from 'react';
import { MessageSquare, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <MessageSquare size={14} />
          <span>Client Feedback</span>
        </div>
        <h2 className="section-title">
          Endorsements & <span className="gradient-text">Testimonials</span>
        </h2>
        <p className="section-subtitle">
          What engineering leaders, startup founders, and product managers say about working together.
        </p>
      </div>

      <div style={{ maxWidth: '850px', margin: '0 auto' }}>
        <div className="glass-card" style={{
          padding: '3rem 2.5rem',
          position: 'relative',
          borderColor: 'rgba(99, 102, 241, 0.3)',
          boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.6)'
        }}>
          {/* Quote Icon */}
          <div style={{
            position: 'absolute',
            top: '1.5rem',
            right: '2rem',
            color: 'rgba(99, 102, 241, 0.2)'
          }}>
            <Quote size={64} />
          </div>

          {/* Star Ratings */}
          <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} size={18} color="#f59e0b" fill="#f59e0b" />
            ))}
          </div>

          {/* Quote Text */}
          <p style={{
            fontSize: '1.2rem',
            lineHeight: 1.7,
            color: '#f8fafc',
            fontStyle: 'italic',
            marginBottom: '2rem',
            position: 'relative',
            zIndex: 1
          }}>
            "{current.quote}"
          </p>

          {/* Author Meta */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img
                src={current.avatar}
                alt={current.name}
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #38bdf8'
                }}
              />
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{current.name}</h4>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                  {current.role} at <span style={{ color: '#38bdf8' }}>{current.company}</span>
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handlePrev}
                className="btn-icon"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="btn-icon"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: idx === currentIndex ? '#38bdf8' : 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
