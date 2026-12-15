import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  depth: number;
  color: string;
}

const STAR_COLORS = [
  'rgba(219, 231, 255, 1)',
  'rgba(246, 230, 190, 1)',
  'rgba(174, 196, 255, 1)',
  'rgba(222, 207, 255, 1)',
];

/**
 * A lightweight canvas starfield. It is deliberately dependency-free and
 * keeps all per-frame work outside React state.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const makeStars = () => {
      const count = Math.min(
        280,
        Math.max(100, Math.floor((width * height) / 8500)),
      );
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() < 0.08 ? 1.3 + Math.random() * 1.1 : 0.35 + Math.random() * 0.8,
        alpha: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.6,
        depth: 0.25 + Math.random() * 0.75,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));
    };

    const draw = (time: number, still = false) => {
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      for (const star of stars) {
        const twinkle = still
          ? 1
          : 0.68 + 0.32 * Math.sin(time * 0.0009 * star.speed + star.phase);
        const x = star.x + pointer.x * star.depth * 16;
        const y = star.y + pointer.y * star.depth * 16;

        context.globalAlpha = star.alpha * twinkle;
        context.fillStyle = star.color;
        context.beginPath();
        context.arc(x, y, star.radius, 0, Math.PI * 2);
        context.fill();

        if (star.radius > 1.2) {
          context.globalAlpha = star.alpha * twinkle * 0.16;
          context.beginPath();
          context.arc(x, y, star.radius * 3.4, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      draw(0, true);
    };

    const loop = (time: number) => {
      draw(time);
      frame = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / Math.max(width, 1) - 0.5;
      pointer.targetY = event.clientY / Math.max(height, 1) - 0.5;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (!reduceMotion) {
      frame = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
