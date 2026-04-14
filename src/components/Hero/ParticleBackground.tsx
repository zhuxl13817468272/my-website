import { useEffect, useRef, useCallback } from 'react';

interface ParticleBackgroundProps {
  particleCount?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
}

export function ParticleBackground({ particleCount = 60 }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Detect dark mode
    const isDark = document.documentElement.classList.contains('dark');

    // Particle colors based on theme
    const colors = isDark
      ? ['#60a5fa', '#818cf8', '#a78bfa', '#c084fc']
      : ['#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'];

    // Create particles
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw particles (static, no animation)
    particles.forEach((particle) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = isDark ? 0.6 : 0.4;
      ctx.fill();
    });

    // Draw connection lines (static)
    particles.forEach((p1, i) => {
      particles.slice(i + 1).forEach((p2) => {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const maxDistance = window.innerWidth < 768 ? 80 : 120;

        if (distance < maxDistance) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = isDark ? '#60a5fa' : '#3b82f6';
          ctx.globalAlpha = isDark ? 0.15 : 0.1;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    });
  }, [particleCount]);

  useEffect(() => {
    drawParticles();

    // Redraw on theme change
    const observer = new MutationObserver(() => {
      drawParticles();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Redraw on resize
    window.addEventListener('resize', drawParticles);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', drawParticles);
    };
  }, [drawParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
