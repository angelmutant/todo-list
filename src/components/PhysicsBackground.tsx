'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface Particle {
  id: number;
  element: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function PhysicsBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const particles: Particle[] = [];
    const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

    // Create floating particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 40 + 20;
      
      particle.style.position = 'absolute';
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.borderRadius = '50%';
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particle.style.opacity = '0.15';
      particle.style.pointerEvents = 'none';
      particle.style.filter = 'blur(0.5px)';
      
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      
      container.appendChild(particle);

      particles.push({
        id: i,
        element: particle,
        x,
        y,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
      });
    }

    // Animate particles with physics simulation
    let animationId: number;
    const animate = () => {
      particles.forEach((particle) => {
        // Apply gravity
        particle.vy += 0.08;
        
        // Apply friction
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off walls
        if (particle.x <= 0 || particle.x >= window.innerWidth - particle.element.offsetWidth) {
          particle.vx *= -0.8;
          particle.x = Math.max(0, Math.min(window.innerWidth - particle.element.offsetWidth, particle.x));
        }
        if (particle.y <= 0 || particle.y >= window.innerHeight - particle.element.offsetHeight) {
          particle.vy *= -0.8;
          particle.y = Math.max(0, Math.min(window.innerHeight - particle.element.offsetHeight, particle.y));
        }
        
        // Update DOM
        particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
      });
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Mouse interaction - particles react to mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      particles.forEach((particle) => {
        const dx = e.clientX - particle.x;
        const dy = e.clientY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          const force = (200 - distance) / 200 * 0.5;
          particle.vx += (dx / distance) * force;
          particle.vy += (dy / distance) * force;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      particles.forEach(particle => {
        if (particle.element.parentNode) {
          particle.element.parentNode.removeChild(particle.element);
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ overflow: 'hidden' }}
    />
  );
}
