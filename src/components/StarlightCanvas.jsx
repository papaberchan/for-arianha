import { useEffect, useRef } from 'react';

function drawTinyHeart(ctx, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  const s = size;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s * 0.5, -s * 0.35, s * 1.35, s * 0.15, 0, s * 1.25);
  ctx.bezierCurveTo(-s * 1.35, s * 0.15, -s * 0.5, -s * 0.35, 0, s * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawFourPointStar(ctx, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2;
    const ox = Math.cos(angle) * size;
    const oy = Math.sin(angle) * size;
    const ia = angle + Math.PI / 4;
    const ix = Math.cos(ia) * (size * 0.24);
    const iy = Math.sin(ia) * (size * 0.24);
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Lightweight, mobile-optimized canvas rendering twinkling stars,
 * drifting soft blush hearts, and subtle sparkle bursts on demand.
 */
export default function StarlightCanvas({ burstSignal = 0 }) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  // Spawn a dreamy burst of warm cream/blush/gold sparkles & tiny hearts
  useEffect(() => {
    if (!burstSignal) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const palette = ['#fdf6ef', '#f4c7d3', '#efd0a6', '#e8a7b8'];
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = width < 640 ? 28 : 44;

    for (let i = 0; i < count; i += 1) {
      const originX = width * (0.28 + Math.random() * 0.44);
      const originY = height * (0.35 + Math.random() * 0.35);
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.7 + Math.random() * 2.5;
      sparksRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.15,
        size: 3 + Math.random() * 5,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.01,
        color: palette[i % palette.length],
        isHeart: i % 3 === 0,
      });
    }
  }, [burstSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let stars = [];
    let floaters = [];

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 640;
      const starCount = isMobile ? 42 : 76;
      const floaterCount = isMobile ? 8 : 14;

      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.45,
        baseAlpha: 0.22 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
        color: i % 4 === 0 ? '#f4c7d3' : i % 3 === 0 ? '#efd0a6' : '#fdf6ef',
        twinkleStar: i % 10 === 0,
      }));

      floaters = Array.from({ length: floaterCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: 0.14 + Math.random() * 0.24,
        drift: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        size: 3.4 + Math.random() * 3.8,
        alpha: 0.1 + Math.random() * 0.14,
        color: i % 2 === 0 ? '#f4c7d3' : '#efd0a6',
        isHeart: i % 2 === 0,
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        if (s.twinkleStar) {
          drawFourPointStar(ctx, s.x, s.y, s.r * 2.4, s.color, s.baseAlpha * 0.85);
        } else {
          ctx.globalAlpha = s.baseAlpha * 0.75;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
    };

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const wave = 0.55 + 0.45 * Math.sin(s.phase + t * s.speed);
        const alpha = s.baseAlpha * wave;
        if (s.twinkleStar) {
          drawFourPointStar(ctx, s.x, s.y, s.r * 2.6, s.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < floaters.length; i += 1) {
        const f = floaters[i];
        f.y -= f.vy;
        const x = f.x + Math.sin(f.phase + t * 0.008) * (16 * f.drift);
        if (f.y < -20) {
          f.y = height + 20;
          f.x = Math.random() * width;
        }
        if (f.isHeart) {
          drawTinyHeart(ctx, x, f.y, f.size, f.color, f.alpha);
        } else {
          drawFourPointStar(ctx, x, f.y, f.size * 0.9, f.color, f.alpha * 1.15);
        }
      }

      // Update any gentle sparkle bursts
      const activeSparks = sparksRef.current;
      for (let i = activeSparks.length - 1; i >= 0; i -= 1) {
        const p = activeSparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.022; // gentle feather gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          activeSparks.splice(i, 1);
          continue;
        }
        if (p.isHeart) {
          drawTinyHeart(ctx, p.x, p.y, p.size, p.color, p.alpha);
        } else {
          drawFourPointStar(ctx, p.x, p.y, p.size, p.color, p.alpha);
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    setup();
    if (prefersReduced) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    const onResize = () => {
      setup();
      if (prefersReduced) drawStatic();
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="starlight-canvas" aria-hidden="true" />;
}
