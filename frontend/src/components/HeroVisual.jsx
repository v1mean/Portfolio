import { useRef } from 'react';

const FLOATING_BADGES = [
  { label: 'React 19', pos: 'badge-tl' },
  { label: 'Node.js', pos: 'badge-tr' },
  { label: 'MongoDB', pos: 'badge-bl' },
  { label: 'AWS / Cloud', pos: 'badge-br' },
];

export default function HeroVisual() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div className="hero-visual" aria-hidden="true">
      {/* Decorative orbital glow rings */}
      <div className="hero-orbit hero-orbit-outer" />
      <div className="hero-orbit hero-orbit-inner" />

      {/* Floating tech chips */}
      {FLOATING_BADGES.map((b) => (
        <div key={b.label} className={`hero-float-chip ${b.pos}`}>
          <span className="hero-float-dot" />
          {b.label}
        </div>
      ))}

      {/* Interactive 3D Code Profile Card */}
      <div
        ref={cardRef}
        className="hero-code-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="hero-code-header">
          <div className="hero-code-dots">
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
          <span className="hero-code-filename">vimean.config.ts</span>
          <span className="hero-code-status">
            <span className="status-pulse" />
            online
          </span>
        </div>

        <pre className="hero-code-body">
          <code>
            <span className="code-kw">const</span>{' '}
            <span className="code-var">developer</span>{' '}
            <span className="code-op">=</span> {'{\n'}
            {'  '}<span className="code-key">name</span>:{' '}
            <span className="code-str">&quot;Ngorn Vimean&quot;</span>,{'\n'}
            {'  '}<span className="code-key">role</span>:{' '}
            <span className="code-str">&quot;Full-Stack Developer&quot;</span>,{'\n'}
            {'  '}<span className="code-key">location</span>:{' '}
            <span className="code-str">&quot;Phnom Penh, KH&quot;</span>,{'\n'}
            {'  '}<span className="code-key">stack</span>: [
            <span className="code-str">&quot;React&quot;</span>,{' '}
            <span className="code-str">&quot;Node&quot;</span>,{' '}
            <span className="code-str">&quot;MongoDB&quot;</span>],{'\n'}
            {'  '}<span className="code-key">experience</span>:{' '}
            <span className="code-num">3</span>,{' '}
            <span className="code-comment">{'// years'}</span>{'\n'}
            {'  '}<span className="code-key">available</span>:{' '}
            <span className="code-bool">true</span>,{'\n'}
            {'};'}
          </code>
        </pre>

        <div className="hero-code-metrics">
          <div className="hero-metric">
            <span className="hero-metric-val">3+</span>
            <span className="hero-metric-lbl">Years Coding</span>
          </div>
          <div className="hero-metric">
            <span className="hero-metric-val">MERN</span>
            <span className="hero-metric-lbl">Core Stack</span>
          </div>
          <div className="hero-metric">
            <span className="hero-metric-val">2028</span>
            <span className="hero-metric-lbl">B.Sc. SE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
