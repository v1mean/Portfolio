import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const getPhnomPenhTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Phnom_Penh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

const NODE_COUNT = 130;

// Generate evenly distributed points on a unit sphere (Fibonacci lattice)
const SPHERE_POINTS = Array.from({ length: NODE_COUNT }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
    size: i % 11 === 0 ? 2.6 : 1.45,
    highlight: i === 24 || i === 58 || i === 91,
  };
});

// Precompute nearby edges for a clean wireframe mesh feel
const EDGES = [];
for (let i = 0; i < SPHERE_POINTS.length; i++) {
  for (let j = i + 1; j < SPHERE_POINTS.length; j++) {
    const dx = SPHERE_POINTS[i].x - SPHERE_POINTS[j].x;
    const dy = SPHERE_POINTS[i].y - SPHERE_POINTS[j].y;
    const dz = SPHERE_POINTS[i].z - SPHERE_POINTS[j].z;
    const distSq = dx * dx + dy * dy + dz * dz;
    if (distSq < 0.145) {
      EDGES.push([i, j]);
    }
  }
}

export default function ExperienceVisual() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const [localTime, setLocalTime] = useState(getPhnomPenhTime);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, vx: 0.0045, vy: 0 });
  const angleRef = useRef({ y: 0.4, x: 0.25 });

  useEffect(() => {
    const id = setInterval(() => setLocalTime(getPhnomPenhTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let t = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 340;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 122;

    const isLight = theme === 'light';
    const dotRgb = isLight ? '29, 78, 216' : '96, 165, 250';
    const accentRgb = isLight ? '2, 132, 199' : '56, 189, 248';
    const edgeRgb = isLight ? '37, 99, 235' : '59, 130, 246';

    const render = () => {
      t += 0.025;
      ctx.clearRect(0, 0, size, size);

      if (!dragRef.current.active) {
        angleRef.current.y += dragRef.current.vx;
        angleRef.current.x += dragRef.current.vy;
        // Gently decay momentum back to calm auto-rotation
        dragRef.current.vx += (0.004 - dragRef.current.vx) * 0.03;
        dragRef.current.vy *= 0.94;
      }

      const cosY = Math.cos(angleRef.current.y);
      const sinY = Math.sin(angleRef.current.y);
      const cosX = Math.cos(angleRef.current.x);
      const sinX = Math.sin(angleRef.current.x);

      // Subtle atmospheric halo behind sphere
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius * 1.25);
      halo.addColorStop(0, `rgba(${edgeRgb}, ${isLight ? 0.1 : 0.16})`);
      halo.addColorStop(0.7, `rgba(${accentRgb}, ${isLight ? 0.03 : 0.05})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbital ring tilted around sphere
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);
      ctx.scale(1, 0.32);
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.24, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${accentRgb}, ${isLight ? 0.25 : 0.2})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting satellite dot
      const satX = Math.cos(t * 0.9) * radius * 1.24;
      const satY = Math.sin(t * 0.9) * radius * 1.24;
      ctx.beginPath();
      ctx.arc(satX, satY, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb}, 0.95)`;
      ctx.fill();
      ctx.restore();

      // Project all 3D points
      const projected = SPHERE_POINTS.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const scale = 2.6 / (2.6 - z2 * 0.65);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          scale,
          size: p.size,
          highlight: p.highlight,
        };
      });

      // Draw wireframe edges
      ctx.lineWidth = 0.8;
      for (const [a, b] of EDGES) {
        const pa = projected[a];
        const pb = projected[b];
        const depth = (pa.z + pb.z) * 0.5;
        if (depth < -0.35) continue;
        const alpha = Math.max(0.03, (depth + 1) * 0.14);
        ctx.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // Draw nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const p of sorted) {
        const alpha = Math.max(0.14, Math.min(1, (p.z + 1.15) / 2.0));
        if (p.highlight && p.z > -0.1) {
          const pulse = (Math.sin(t * 2.2) + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 4 + pulse * 7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accentRgb}, ${(0.55 - pulse * 0.45) * alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 3.2 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${alpha})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.size * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [theme]);

  const handlePointerDown = (e) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    angleRef.current.y += dx * 0.008;
    angleRef.current.x = Math.max(-1.1, Math.min(1.1, angleRef.current.x + dy * 0.008));
    dragRef.current.vx = dx * 0.003;
    dragRef.current.vy = dy * 0.003;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <aside className="globe-panel">
      <div className="globe-hud-top">
        <span className="globe-coord">{localTime} ICT</span>
        <span className="globe-loc">
          <span className="globe-loc-dot" />
          Phnom Penh · UTC+7
        </span>
      </div>

      <div
        className="globe-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        title="Drag to spin"
      >
        <canvas ref={canvasRef} className="globe-canvas" />
      </div>

      <div className="globe-hud-bottom">
        <span className="globe-hint">Drag sphere to rotate</span>
        <Link to="/experience" className="globe-link" id="view-experience-btn">
          Full Timeline →
        </Link>
      </div>
    </aside>
  );
}
