import { useEffect, useRef } from 'react';
import './BackgroundLayout.css';

export default function BackgroundLayout() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Initialize particles
    const particles = [];
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse transition
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. Draw Large Amber Hero Glow (static behind hero)
      const heroGlowX = width * 0.5;
      const heroGlowY = Math.min(height * 0.35, 300);
      const heroGlow = ctx.createRadialGradient(
        heroGlowX,
        heroGlowY,
        0,
        heroGlowX,
        heroGlowY,
        width * 0.4
      );
      heroGlow.addColorStop(0, 'rgba(255, 153, 50, 0.07)'); // Deep Saffron
      heroGlow.addColorStop(0.5, 'rgba(255, 200, 1, 0.03)'); // Forsythia
      heroGlow.addColorStop(1, 'rgba(23, 43, 54, 0)');
      ctx.fillStyle = heroGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Mouse Spotlight Radial Glow
      if (mouse.x > 0 && mouse.y > 0) {
        const mouseGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          350
        );
        mouseGlow.addColorStop(0, 'rgba(217, 232, 226, 0.02)'); // Muted Arctic Powder
        mouseGlow.addColorStop(0.5, 'rgba(17, 76, 90, 0.01)');
        mouseGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mouseGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Draw and update Cyan/Mint particles
      ctx.fillStyle = 'rgba(217, 232, 226, 0.7)'; // Mystic Mint / Cyan tint
      particles.forEach((p) => {
        // Move particle
        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce off bounds
        if (p.x < 0 || p.x > width) p.speedX *= -1;
        if (p.y < 0 || p.y > height) p.speedY *= -1;

        // Draw particle with gradient/glow look
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="bg-layout-container" aria-hidden="true">
      {/* Layer 1: Dark Teal Gradient Backing */}
      <div className="bg-layout-gradient" />
      
      {/* Layer 3 & 6: Canvas for Amber glow, particles, and mouse spotlight */}
      <canvas ref={canvasRef} className="bg-layout-canvas" />

      {/* Layer 4: Subtle Grid Overlay */}
      <div className="bg-layout-grid" />

      {/* Layer 5: Noise overlay */}
      <div className="bg-layout-noise" />
    </div>
  );
}
