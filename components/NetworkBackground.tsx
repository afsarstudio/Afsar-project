'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0 = background (far), 1 = midground, 2 = foreground (near)
  pulseTimer: number;
  pulseSpeed: number;
  brightness: number;
  color: string;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const scrollRef = useRef({ current: 0, target: 0 });
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    // Detect reduced motion preference changes
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive node density selection
    const getParticleCount = (w: number) => {
      if (w < 640) return 24; // Extremely fast, lightweight mobile cap
      if (w < 1024) return 60; // Tablet cap
      return 110; // Optimized desktop cap
    };

    const initParticles = () => {
      particles = [];
      const count = getParticleCount(width);

      // 1. Regular background/midground/foreground points spread across the viewport
      for (let i = 0; i < count; i++) {
        const depthVal = Math.random();
        let depth = 1; // Midground
        let radius = 1.2;
        let brightness = 0.4 + Math.random() * 0.4;
        let color = 'rgba(40, 130, 255, ';

        if (depthVal < 0.45) {
          depth = 0; // Background
          radius = 0.6 + Math.random() * 0.4;
          brightness = 0.2 + Math.random() * 0.2;
          color = 'rgba(20, 100, 220, ';
        } else if (depthVal > 0.85) {
          depth = 2; // Foreground
          radius = 1.6 + Math.random() * 0.8;
          brightness = 0.6 + Math.random() * 0.4;
          color = 'rgba(0, 210, 255, ';
        }

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (depth === 0 ? 0.08 : depth === 1 ? 0.15 : 0.25),
          vy: (Math.random() - 0.5) * (depth === 0 ? 0.08 : depth === 1 ? 0.15 : 0.25),
          radius,
          depth,
          pulseTimer: Math.random() * Math.PI,
          pulseSpeed: 0.01 + Math.random() * 0.02,
          brightness,
          color,
        });
      }

      // 2. Extra High density cluster strictly for the HERO section area (Top Right quadrant roughly)
      // This cluster will look like a premium structured system being assembled
      const heroClusterCount = width < 640 ? 5 : width < 1024 ? 12 : 22;
      const clusterCenterX = width * 0.7;
      const clusterCenterY = height * 0.35;

      for (let i = 0; i < heroClusterCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * Math.min(width * 0.2, 220);
        const x = clusterCenterX + Math.cos(angle) * distance;
        const y = clusterCenterY + Math.sin(angle) * distance;

        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          radius: 1.0 + Math.random() * 1.0,
          depth: Math.random() > 0.5 ? 1 : 2,
          pulseTimer: Math.random() * Math.PI,
          pulseSpeed: 0.02 + Math.random() * 0.03,
          brightness: 0.5 + Math.random() * 0.5,
          color: 'rgba(0, 225, 255, ',
        });
      }
    };

    initParticles();

    // Mouse movement listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
      mouseRef.current.active = false;
    };

    // Scroll listener
    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Animation loop
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth scroll interpolation
      scrollRef.current.current += (scrollRef.current.target - scrollRef.current.current) * 0.08;
      const scrollOffset = scrollRef.current.current * 0.15; // Subtle parallax drift

      // Smooth mouse coordinate interpolation
      if (mouseRef.current.active) {
        if (mouseRef.current.x === -1000) {
          mouseRef.current.x = mouseRef.current.targetX;
          mouseRef.current.y = mouseRef.current.targetY;
        } else {
          mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
          mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;
        }
      } else {
        mouseRef.current.x = -1000;
        mouseRef.current.y = -1000;
      }

      // Draw connections
      const maxDistance = width < 640 ? 80 : 135;
      const maxDistanceSq = maxDistance * maxDistance;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Dynamic scroll shift applied temporarily for rendering calculations
        const p1X = p1.x;
        const p1Y = (p1.y - (scrollOffset * (p1.depth + 1) * 0.2) + height) % height;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          
          // Only connect particles in matching or adjacent layers to improve spatial depth
          if (Math.abs(p1.depth - p2.depth) > 1) continue;

          // On mobile, skip connecting background particles to keep connection complexity ultra-low
          if (width < 640 && (p1.depth === 0 || p2.depth === 0)) continue;

          const p2X = p2.x;
          const p2Y = (p2.y - (scrollOffset * (p2.depth + 1) * 0.2) + height) % height;

          const dx = p1X - p2X;
          const dy = p1Y - p2Y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistanceSq) {
            const dist = Math.sqrt(distSq); // Only compute Math.sqrt when actually drawing a line!
            // Fade out connections that are far
            const alphaBase = (1 - dist / maxDistance);
            
            // Render depth factor for connections
            const depthFactor = p1.depth === 0 ? 0.06 : p1.depth === 1 ? 0.12 : 0.22;
            let alpha = alphaBase * depthFactor;

            // Highlight connection slightly near mouse cursor to make network look reactive
            if (mouseRef.current.active && width >= 640) {
              const mx = mouseRef.current.x;
              const my = mouseRef.current.y;
              const dToMouse1 = Math.sqrt((p1X - mx) ** 2 + (p1Y - my) ** 2);
              const dToMouse2 = Math.sqrt((p2X - mx) ** 2 + (p2Y - my) ** 2);
              
              if (dToMouse1 < 160 || dToMouse2 < 160) {
                alpha += (1 - Math.min(dToMouse1, dToMouse2) / 160) * 0.08;
              }
            }

            if (alpha > 0) {
              ctx.beginPath();
              ctx.moveTo(p1X, p1Y);
              ctx.lineTo(p2X, p2Y);
              
              // Secondary lines versus primary lines based on particle properties
              if (p1.depth === 2 || p2.depth === 2) {
                ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
              } else {
                ctx.strokeStyle = `rgba(40, 130, 255, ${alpha})`;
              }
              
              ctx.lineWidth = p1.depth === 2 ? 0.85 : 0.6;
              ctx.stroke();
            }
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Animate particles slowly if reduced motion is disabled
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Wrap around viewport edges
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          // Mouse drift influence
          if (mouseRef.current.active) {
            const dx = mouseRef.current.x - p.x;
            const dy = mouseRef.current.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 200) {
              const force = (1 - dist / 200) * 0.06;
              p.x += (dx / dist) * force * (p.depth + 1);
              p.y += (dy / dist) * force * (p.depth + 1);
            }
          }

          // Pulse animation factor
          p.pulseTimer += p.pulseSpeed;
        }

        const currentY = (p.y - (scrollOffset * (p.depth + 1) * 0.2) + height) % height;
        const pulse = 0.8 + Math.sin(p.pulseTimer) * 0.2;
        const finalRadius = p.radius * (reducedMotion ? 1 : pulse);

        ctx.beginPath();
        ctx.arc(p.x, currentY, finalRadius, 0, Math.PI * 2);

        // Core fill colors
        let drawAlpha = p.brightness;
        if (p.depth === 2) {
          drawAlpha *= 1.2;
        }

        ctx.fillStyle = `${p.color}${drawAlpha})`;
        ctx.fill();

        // Optional subtle premium point aura for important larger foreground nodes
        if (p.depth === 2 && !reducedMotion && i % 8 === 0) {
          ctx.beginPath();
          ctx.arc(p.x, currentY, finalRadius * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6, 182, 212, ${drawAlpha * 0.08})`;
          ctx.fill();
        }
      }

      // Mouse subtle cursor glow overlay (strictly matching color palette, <5% contrast saturation)
      if (mouseRef.current.active && !reducedMotion) {
        const grad = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          240
        );
        grad.addColorStop(0, 'rgba(0, 140, 255, 0.05)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#050607]">
      {/* 1. HTML5 High-Performance Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-70 pointer-events-none"
      />

      {/* 2. Super subtle geometric CSS grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(60, 150, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(60, 150, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* 3. Deep space premium radial glows to enrich layout backing without neon bleeding */}
      <div 
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 75% 30%, rgba(0, 140, 255, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 25% 70%, rgba(0, 210, 255, 0.08) 0%, transparent 40%)
          `
        }}
      />
    </div>
  );
}
