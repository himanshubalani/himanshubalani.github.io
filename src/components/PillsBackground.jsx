import { useEffect, useRef } from 'react';

const SECTION_PILL_COLORS = {
  home:     [114, 137, 218], // #7289DA (discord)
  about:    [64, 117, 239],  // #4075EF (toolJetBlue)
  projects: [227, 160, 24],  // #E3A018 (rustyOrange)
  socials:  [255, 178, 239], // #FFB2EF (lavenderPink)
};

export default function PillsBackground({ activeSection = 'home' }) {
  const canvasRef = useRef(null);
  const targetColorRef = useRef(SECTION_PILL_COLORS.home);

  useEffect(() => {
    targetColorRef.current = SECTION_PILL_COLORS[activeSection] || SECTION_PILL_COLORS.home;
  }, [activeSection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let pills = [];
    let rows = 10;
    let cols = 20;
    const currentRgb = [...targetColorRef.current];

    const initGrid = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      rows = Math.max(6, Math.round(h / 70));
      cols = w <= 900 ? Math.max(4, Math.round(w / 85)) : Math.max(10, Math.round(w / 75));

      pills = Array.from({ length: rows * cols }, () => ({
        baseWidth: 6 + Math.random() * 14,
        delay: Math.random() * Math.PI * 2,
      }));
    };

    initGrid();
    window.addEventListener('resize', initGrid);

    const start = performance.now();
    const duration = 4000;

    const render = (now) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Smoothly lerp RGB toward active section's pill color
      const target = targetColorRef.current;
      for (let i = 0; i < 3; i++) {
        currentRgb[i] += (target[i] - currentRgb[i]) * 0.06;
      }

      const elapsed = (now - start) % (duration * 2);
      const rawT = elapsed <= duration ? elapsed / duration : 2 - elapsed / duration;
      // Ease-in-out
      const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const cellW = w / (cols + 1);
      const cellH = h / (rows + 1);
      const pillThickness = Math.min(cellW * 0.35, 14);
      const baseScale = Math.min(w, h) / 600;
      const r = Math.round(currentRgb[0]);
      const g = Math.round(currentRgb[1]);
      const b = Math.round(currentRgb[2]);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const pill = pills[row * cols + col];
          if (!pill) continue;

          const wave = (Math.sin(t * Math.PI * 2 + pill.delay) + 1) / 2;
          const pillLen = (pill.baseWidth * baseScale) + wave * (22 * baseScale);
          const alpha = 0.1 + wave * 0.28;

          const cx = (col + 1) * cellW + (row % 2 === 1 ? cellW * 0.5 : 0);
          const cy = (row + 1) * cellH + (col % 2 === 1 ? pillLen * 0.5 : 0);

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.roundRect(
            cx - pillLen / 2,
            cy - pillThickness / 2,
            pillLen,
            pillThickness,
            Math.min(pillThickness / 2, 6)
          );
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', initGrid);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}