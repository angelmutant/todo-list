'use client';

import { useEffect, useRef, useState } from 'react';

interface PhysicsObject {
  element: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  angleVelocity: number;
}

export function DemoPhysics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !containerRef.current) return;

    const container = containerRef.current;
    const objects: PhysicsObject[] = [];
    const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

    // Create physics objects like the demo
    for (let i = 0; i < 8; i++) {
      const obj = document.createElement('div');
      const size = Math.random() * 60 + 40;
      
      obj.style.position = 'absolute';
      obj.style.width = size + 'px';
      obj.style.height = size + 'px';
      obj.style.borderRadius = '50%';
      obj.style.background = colors[i % colors.length];
      obj.style.opacity = '0.8';
      obj.style.pointerEvents = 'none';
      obj.style.display = 'flex';
      obj.style.alignItems = 'center';
      obj.style.justifyContent = 'center';
      obj.style.color = 'white';
      obj.style.fontSize = '20px';
      obj.style.fontWeight = 'bold';
      obj.innerHTML = ['🎯', '⚡', '🌟', '🔥', '💎', '🚀', '💫', '✨'][i];
      
      const x = Math.random() * (window.innerWidth - size);
      const y = Math.random() * (window.innerHeight - size);
      
      obj.style.left = x + 'px';
      obj.style.top = y + 'px';
      
      container.appendChild(obj);

      objects.push({
        element: obj,
        x,
        y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        angle: Math.random() * Math.PI * 2,
        angleVelocity: (Math.random() - 0.5) * 0.1,
      });
    }

    // Physics animation loop
    let animationId: number;
    const animate = () => {
      objects.forEach((obj) => {
        // Apply physics like the demo
        obj.vy += 0.2; // gravity
        obj.vx *= 0.99; // friction
        obj.vy *= 0.99;
        
        // Update position
        obj.x += obj.vx;
        obj.y += obj.vy;
        
        // Rotation
        obj.angle += obj.angleVelocity;
        
        // Bounce off walls with energy loss
        if (obj.x <= 0 || obj.x >= window.innerWidth - obj.element.offsetWidth) {
          obj.vx *= -0.8;
          obj.angleVelocity *= -1;
          obj.x = Math.max(0, Math.min(window.innerWidth - obj.element.offsetWidth, obj.x));
        }
        if (obj.y <= 0 || obj.y >= window.innerHeight - obj.element.offsetHeight) {
          obj.vy *= -0.7;
          obj.angleVelocity *= 0.9;
          obj.y = Math.max(0, Math.min(window.innerHeight - obj.element.offsetHeight, obj.y));
        }
        
        // Update DOM with rotation
        obj.element.style.transform = `translate(${obj.x}px, ${obj.y}px) rotate(${obj.angle}rad)`;
      });
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Mouse interaction - objects react to mouse
    const handleMouseMove = (e: MouseEvent) => {
      objects.forEach((obj) => {
        const dx = e.clientX - obj.x;
        const dy = e.clientY - obj.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 250) {
          const force = (250 - distance) / 250 * 2;
          obj.vx += (dx / distance) * force;
          obj.vy += (dy / distance) * force;
          obj.angleVelocity += (Math.random() - 0.5) * 0.2;
        }
      });
    };

    // Click interaction - explosion effect
    const handleClick = (e: MouseEvent) => {
      objects.forEach((obj) => {
        const dx = e.clientX - obj.x;
        const dy = e.clientY - obj.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 300) {
          const explosionForce = (300 - distance) / 300 * 15;
          obj.vx += (dx / distance) * explosionForce;
          obj.vy += (dy / distance) * explosionForce;
          obj.angleVelocity += (Math.random() - 0.5) * 0.5;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationId);
      objects.forEach(obj => {
        if (obj.element.parentNode) {
          obj.element.parentNode.removeChild(obj.element);
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ overflow: 'hidden', opacity: isMounted ? 1 : 0 }}
    />
  );
}
