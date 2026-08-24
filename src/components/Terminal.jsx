import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, RotateCcw } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, PROJECTS, EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';

export default function Terminal() {
  const [inputVal, setInputVal] = useState('');
  const [accentColor, setAccentColor] = useState('#34d399');
  const [history, setHistory] = useState([
    { type: 'system', content: 'Welcome to HAQUENAWAZ KHAN CLI Terminal [Version 2.4.0]' },
    { type: 'system', content: 'Type "help" to view the list of available commands.' }
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cmdHistory, setCmdHistory] = useState([]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    setCmdHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    const newHistory = [...history, { type: 'user', content: cmdStr }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'output',
          content: `Available commands:
  help        - Show this help menu
  whoami      - Print Haquenawaz Khan's bio & summary
  skills      - List core CS fundamentals, languages & frameworks
  projects    - Display Lakeside Hotel & ApnaBazaar projects
  education   - Display MCA, BCA & School education credentials
  achievements- Display LeetCode Knight, IIT Madras & contest ranks
  contact     - Display email & social profiles
  quote       - Print an engineering quote
  theme       - Toggle terminal accent color
  clear       - Clear the terminal screen`
        });
        break;

      case 'whoami':
        newHistory.push({
          type: 'output',
          content: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}
Location: ${PERSONAL_INFO.location}
Status:   ${PERSONAL_INFO.status}
Bio:      ${PERSONAL_INFO.bio}`
        });
        break;

      case 'skills':
        const skillsText = SKILL_CATEGORIES.map(c => 
          `[${c.category}]\n` + c.skills.map(s => `  • ${s.name} (${s.level}%)`).join('\n')
        ).join('\n\n');
        newHistory.push({ type: 'output', content: skillsText });
        break;

      case 'projects':
        const projectsText = PROJECTS.map((p, i) => 
          `${i + 1}. ${p.title} (${p.category})\n   Stack: ${p.tags.join(', ')}`
        ).join('\n\n');
        newHistory.push({ type: 'output', content: projectsText });
        break;

      case 'education':
        const eduText = EDUCATION.map((e) =>
          `• ${e.degree} (${e.period})\n  ${e.institution}\n  Score: ${e.score}`
        ).join('\n\n');
        newHistory.push({ type: 'output', content: eduText });
        break;

      case 'achievements':
        const achText = ACHIEVEMENTS.map((a) =>
          `★ ${a.title} [${a.badge}]\n  ${a.description}`
        ).join('\n\n');
        newHistory.push({ type: 'output', content: achText });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          content: `Email:    ${PERSONAL_INFO.email}
GitHub:   ${PERSONAL_INFO.socials.github}
LinkedIn: ${PERSONAL_INFO.socials.linkedin}
LeetCode: ${PERSONAL_INFO.socials.leetcode}`
        });
        break;

      case 'quote':
        const quotes = [
          '"Simplicity is prerequisite for reliability." — Edsger W. Dijkstra',
          '"Make it work, make it right, make it fast." — Kent Beck',
          '"First, solve the problem. Then, write the code." — John Johnson',
          '"Good code is its own best documentation." — Steve McConnell'
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        newHistory.push({ type: 'output', content: randomQuote });
        break;

      case 'theme':
        const colors = ['#34d399', '#38bdf8', '#fbbf24', '#f472b6'];
        const nextColor = colors[(colors.indexOf(accentColor) + 1) % colors.length];
        setAccentColor(nextColor);
        newHistory.push({ type: 'output', content: `Terminal accent theme color updated.` });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          content: `Command not recognized: "${trimmed}". Type "help" for a list of available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      if (cmdHistory.length > 0) {
        const nextIdx = historyIndex + 1 < cmdHistory.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="section-container">
      <div className="section-header">
        <div className="section-badge">
          <TerminalIcon size={14} />
          <span>Interactive CLI</span>
        </div>
        <h2 className="section-title">
          Developer <span className="gradient-text">Command Line Interface</span>
        </h2>
        <p className="section-subtitle">
          Type commands to explore Haquenawaz's DSA stats, education details, skills matrix, and projects.
        </p>
      </div>

      <div className="glass-card" style={{
        maxWidth: '900px',
        margin: '0 auto',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
      }}>
        {/* Terminal Header Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.85rem 1.25rem',
          background: 'rgba(15, 23, 42, 0.95)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
            <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
            <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981' }} />
          </div>

          <div style={{
            fontSize: '0.85rem',
            fontFamily: 'var(--font-code)',
            color: '#94a3b8',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <TerminalIcon size={16} color={accentColor} />
            <span>haquenawaz@dev-box:~ (zsh)</span>
          </div>

          <button
            onClick={() => handleCommand('clear')}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.8rem'
            }}
            title="Reset Terminal"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>

        {/* Terminal Body */}
        <div style={{
          padding: '1.5rem',
          background: '#090d16',
          fontFamily: 'var(--font-code)',
          fontSize: '0.9rem',
          minHeight: '340px',
          maxHeight: '450px',
          overflowY: 'auto',
          lineHeight: 1.6
        }}>
          {history.map((item, idx) => (
            <div key={idx} style={{ marginBottom: '0.75rem' }}>
              {item.type === 'user' && (
                <div style={{ display: 'flex', gap: '0.6rem', color: '#f8fafc' }}>
                  <span style={{ color: accentColor, fontWeight: 600 }}>haquenawaz@zsh ~$</span>
                  <span>{item.content}</span>
                </div>
              )}
              {item.type === 'system' && (
                <div style={{ color: '#64748b', fontStyle: 'italic' }}>{item.content}</div>
              )}
              {item.type === 'output' && (
                <pre style={{
                  color: '#cbd5e1',
                  whiteSpace: 'pre-wrap',
                  margin: 0,
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.88rem'
                }}>
                  {item.content}
                </pre>
              )}
              {item.type === 'error' && (
                <div style={{ color: '#f87171' }}>{item.content}</div>
              )}
            </div>
          ))}

          {/* Active Input Line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.5rem' }}>
            <span style={{ color: accentColor, fontWeight: 700 }}>haquenawaz@zsh ~$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help'..."
              autoFocus
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#ffffff',
                fontFamily: 'var(--font-code)',
                fontSize: '0.9rem'
              }}
            />
            <CornerDownLeft size={14} color="#64748b" />
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    </section>
  );
}
