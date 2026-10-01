import React, { useEffect, useRef } from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import { SacredGeometryId } from '../../types/terminal';

interface RitualParticleCanvasProps {
  isHumming?: boolean;
  intensity?: 'low' | 'medium' | 'high';
  elementTheme?: 'fire' | 'ether' | 'water' | 'earth' | 'air';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
  rune?: string;
}

export const RitualParticleCanvas: React.FC<RitualParticleCanvasProps> = ({
  isHumming = false,
  intensity = 'high',
  elementTheme = 'fire',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  const { activeGeometry, activeFrequency, activeThemeConfig } = useTerminalStore();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particle Palette based on theme
    const themeColors = {
      fire: ['#f59e0b', '#d97706', '#ef4444', '#f97316', '#fbbf24'],
      ether: ['#a855f7', '#8b5cf6', '#6366f1', '#ec4899', '#c084fc'],
      water: ['#06b6d4', '#3b82f6', '#0284c7', '#38bdf8', '#67e8f9'],
      earth: ['#10b981', '#059669', '#d97706', '#84cc16', '#34d399'],
      air: ['#38bdf8', '#818cf8', '#e0e7ff', '#93c5fd', '#c7d2fe'],
    }[elementTheme] || ['#f59e0b', '#d97706', '#8b5cf6', '#fbbf24'];

    const runes = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛋ', 'ᛏ', '✦', '✧', '⍟', '⚡', '93', 'Φ', '⚝'];
    const particleCount = intensity === 'high' ? 65 : intensity === 'medium' ? 40 : 20;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isHumming ? 1.2 : 0.6),
        vy: -Math.random() * (isHumming ? 1.8 : 0.9) - 0.2, // upward drift
        radius: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.7 + 0.2,
        decay: Math.random() * 0.004 + 0.002,
        color: themeColors[Math.floor(Math.random() * themeColors.length)],
        rune: Math.random() < 0.25 ? runes[Math.floor(Math.random() * runes.length)] : undefined,
      });
    }

    let time = 0;

    const drawSacredGeometryInCanvas = (geo: SacredGeometryId, t: number) => {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(t * 0.03);

      const baseOpacity = isHumming ? 0.06 : 0.035;
      const strokeCol = activeThemeConfig.accentColor;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1;
      ctx.globalAlpha = baseOpacity;

      const scale = Math.min(width, height) * 0.38;

      switch (geo) {
        case 'flower_of_life': {
          // Boundary
          ctx.beginPath();
          ctx.arc(0, 0, scale, 0, Math.PI * 2);
          ctx.stroke();

          const r = scale * 0.35;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(Math.cos(rad) * r, Math.sin(rad) * r, r, 0, Math.PI * 2);
            ctx.stroke();
          }
          for (let i = 0; i < 12; i++) {
            const rad = (i * Math.PI) / 6;
            ctx.beginPath();
            ctx.arc(Math.cos(rad) * (r * 1.732), Math.sin(rad) * (r * 1.732), r, 0, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }

        case 'metatron': {
          ctx.beginPath();
          ctx.arc(0, 0, scale, 0, Math.PI * 2);
          ctx.stroke();

          const nodeR = scale * 0.15;
          // Center
          ctx.beginPath();
          ctx.arc(0, 0, nodeR, 0, Math.PI * 2);
          ctx.stroke();

          const nodes: { x: number; y: number }[] = [{ x: 0, y: 0 }];

          // 6 inner + 6 outer
          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            const inX = Math.cos(rad) * (scale * 0.45);
            const inY = Math.sin(rad) * (scale * 0.45);
            nodes.push({ x: inX, y: inY });
            ctx.beginPath();
            ctx.arc(inX, inY, nodeR, 0, Math.PI * 2);
            ctx.stroke();

            const outX = Math.cos(rad + Math.PI / 6) * (scale * 0.85);
            const outY = Math.sin(rad + Math.PI / 6) * (scale * 0.85);
            nodes.push({ x: outX, y: outY });
            ctx.beginPath();
            ctx.arc(outX, outY, nodeR, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Draw vector lines between nodes
          for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
          break;
        }

        case 'sri_yantra': {
          // 4 upward Shiva, 5 downward Shakti
          const triH = scale * 0.9;
          const upSteps = [1.0, 0.75, 0.5, 0.28];
          const downSteps = [1.0, 0.82, 0.62, 0.42, 0.22];

          upSteps.forEach(s => {
            ctx.beginPath();
            ctx.moveTo(0, -triH * s);
            ctx.lineTo(triH * s * 0.866, triH * s * 0.5);
            ctx.lineTo(-triH * s * 0.866, triH * s * 0.5);
            ctx.closePath();
            ctx.stroke();
          });

          downSteps.forEach(s => {
            ctx.beginPath();
            ctx.moveTo(0, triH * s);
            ctx.lineTo(triH * s * 0.866, -triH * s * 0.5);
            ctx.lineTo(-triH * s * 0.866, -triH * s * 0.5);
            ctx.closePath();
            ctx.stroke();
          });

          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          break;
        }

        case 'unicursal_hexagram': {
          // Unbroken single line
          ctx.beginPath();
          ctx.arc(0, 0, scale, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(0, -scale * 0.9);
          ctx.lineTo(scale * 0.65, scale * 0.55);
          ctx.lineTo(-scale * 0.85, -scale * 0.25);
          ctx.lineTo(scale * 0.85, -scale * 0.25);
          ctx.lineTo(-scale * 0.65, scale * 0.55);
          ctx.closePath();
          ctx.stroke();

          // Center solar petals
          for (let i = 0; i < 5; i++) {
            const rad = (i * Math.PI * 2) / 5;
            ctx.beginPath();
            ctx.arc(Math.cos(rad) * (scale * 0.18), Math.sin(rad) * (scale * 0.18), scale * 0.1, 0, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }

        case 'torus': {
          for (let i = 0; i < 12; i++) {
            const angle = (i * Math.PI) / 6;
            ctx.save();
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.ellipse(0, 0, scale * 0.9, scale * 0.32, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          break;
        }

        case 'merkaba': {
          // Upward
          ctx.beginPath();
          ctx.moveTo(0, -scale * 0.9);
          ctx.lineTo(scale * 0.78, scale * 0.45);
          ctx.lineTo(-scale * 0.78, scale * 0.45);
          ctx.closePath();
          ctx.stroke();
          // Downward
          ctx.beginPath();
          ctx.moveTo(0, scale * 0.9);
          ctx.lineTo(scale * 0.78, -scale * 0.45);
          ctx.lineTo(-scale * 0.78, -scale * 0.45);
          ctx.closePath();
          ctx.stroke();

          // 3D Inner struts
          ctx.beginPath();
          ctx.moveTo(0, -scale * 0.9);
          ctx.lineTo(0, scale * 0.45);
          ctx.moveTo(0, scale * 0.9);
          ctx.lineTo(0, -scale * 0.45);
          ctx.stroke();
          break;
        }

        case 'golden_spiral': {
          ctx.beginPath();
          let currentR = scale * 0.05;
          let currentA = 0;
          ctx.moveTo(0, 0);
          for (let i = 0; i < 100; i++) {
            currentA += 0.1;
            currentR *= 1.03;
            const x = Math.cos(currentA) * currentR;
            const y = Math.sin(currentA) * currentR;
            ctx.lineTo(x, y);
            if (currentR > scale) break;
          }
          ctx.stroke();

          [scale * 0.2, scale * 0.4, scale * 0.65, scale * 0.9].forEach(r => {
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.stroke();
          });
          break;
        }

        case 'tesseract': {
          const outerR = scale * 0.85;
          const innerR = scale * 0.42;

          // Outer hex
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            const x = Math.cos(rad) * outerR;
            const y = Math.sin(rad) * outerR;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();

          // Inner hex
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            const x = Math.cos(rad) * innerR;
            const y = Math.sin(rad) * innerR;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();

          // Struts
          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(Math.cos(rad) * outerR, Math.sin(rad) * outerR);
            ctx.lineTo(Math.cos(rad) * innerR, Math.sin(rad) * innerR);
            ctx.stroke();
          }
          break;
        }

        case 'seed_of_life':
        default: {
          const r = scale * 0.45;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          for (let i = 0; i < 6; i++) {
            const rad = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(Math.cos(rad) * r, Math.sin(rad) * r, r, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(0, 0, scale * 0.9, 0, Math.PI * 2);
          ctx.stroke();
          break;
        }
      }

      ctx.restore();
    };

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw the selected active sacred geometry dynamically
      drawSacredGeometryInCanvas(activeGeometry, time);

      // Render Embers & Runes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse attraction
        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            p.vx += (dx / dist) * force * 0.25;
            p.vy += (dy / dist) * force * 0.25;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        // Reset if offscreen or faded
        if (p.alpha <= 0 || p.y < -20 || p.x < -20 || p.x > width + 20) {
          p.x = Math.random() * width;
          p.y = height + 10;
          p.vx = (Math.random() - 0.5) * (isHumming ? 1.4 : 0.8);
          p.vy = -Math.random() * (isHumming ? 2.0 : 1.0) - 0.3;
          p.alpha = Math.random() * 0.8 + 0.3;
          p.color = themeColors[Math.floor(Math.random() * themeColors.length)];
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);

        if (p.rune) {
          ctx.font = '12px monospace';
          ctx.fillStyle = p.color;
          ctx.fillText(p.rune, p.x, p.y);
        } else {
          // Ember particle with soft radial glow
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (isHumming ? 1.3 : 1), 0, Math.PI * 2);
          ctx.fill();

          if (p.radius > 2) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [elementTheme, isHumming, intensity, activeGeometry, activeFrequency, activeThemeConfig]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-65" />;
};
