import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  startX: number;
  startY: number;
  keyframesX: number[];
  keyframesY: number[];
  keyframesRotate: number[];
  keyframesScale: number[];
  color: string;
  shape: 'circle' | 'square' | 'triangle' | 'strip';
  size: number;
  delay: number;
  duration: number;
}

const COLORS = [
  '#4f46e5', // indigo-600
  '#06b6d4', // cyan-500
  '#10b981', // emerald-500
  '#fbbf24', // amber-400
  '#ec4899', // pink-500
  '#8b5cf6', // violet-500
  '#ef4444', // red-500
  '#3b82f6', // blue-500
  '#f97316', // orange-500
];

export default function ConfettiEffect({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    // Safely capture window size
    if (typeof window !== 'undefined') {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });

      const handleResize = () => {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight
        });
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }

    const count = 100;
    const generated: Particle[] = Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 8 + 6; // 6px to 14px
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const shapes: ('circle' | 'square' | 'triangle' | 'strip')[] = ['circle', 'square', 'triangle', 'strip'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      
      const delay = Math.random() * 0.3;
      const duration = Math.random() * 2.2 + 2.0; // 2.0s to 4.2s

      // Let's make 3 types of particle trajectories:
      // - 35% from Left Cannon (shoots diagonally right-up, then gravity pulls down)
      // - 35% from Right Cannon (shoots diagonally left-up, then gravity pulls down)
      // - 30% from Sky Shower (falls from top with wind sway)
      const r = Math.random();
      
      let startX = 0;
      let startY = 0;
      let keyframesX: number[] = [];
      let keyframesY: number[] = [];

      if (r < 0.35) {
        // Left Cannon
        startX = -15;
        startY = dimensions.height * 0.75;
        
        const midX = dimensions.width * (Math.random() * 0.35 + 0.15);
        const endX = dimensions.width * (Math.random() * 0.45 + 0.25);
        
        const peakY = dimensions.height * (Math.random() * 0.25 + 0.1);
        const endY = dimensions.height + 30;

        keyframesX = [startX, midX, endX];
        keyframesY = [startY, peakY, endY];
      } else if (r < 0.7) {
        // Right Cannon
        startX = dimensions.width + 15;
        startY = dimensions.height * 0.75;
        
        const midX = dimensions.width * (1 - (Math.random() * 0.35 + 0.15));
        const endX = dimensions.width * (1 - (Math.random() * 0.45 + 0.25));
        
        const peakY = dimensions.height * (Math.random() * 0.25 + 0.1);
        const endY = dimensions.height + 30;

        keyframesX = [startX, midX, endX];
        keyframesY = [startY, peakY, endY];
      } else {
        // Sky Shower
        startX = Math.random() * dimensions.width;
        startY = -20;
        
        const midX = startX + (Math.random() * 100 - 50);
        const endX = midX + (Math.random() * 100 - 50);
        
        const midY = dimensions.height * 0.5;
        const endY = dimensions.height + 30;

        keyframesX = [startX, midX, endX];
        keyframesY = [startY, midY, endY];
      }

      // Random rotational speeds
      const initialRot = Math.random() * 360;
      const keyframesRotate = [initialRot, initialRot + Math.random() * 360 + 180, initialRot + Math.random() * 720 + 360];
      
      // Scale pop and fade
      const keyframesScale = [0.2, 1.2, 0.8];

      return {
        id: i,
        startX,
        startY,
        keyframesX,
        keyframesY,
        keyframesRotate,
        keyframesScale,
        color,
        shape,
        size,
        delay,
        duration,
      };
    });

    setParticles(generated);
  }, [active, dimensions.width, dimensions.height]);

  if (!active || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden" id="confetti-overlay">
      {particles.map((p) => {
        // Styling definitions for custom shapes
        const isTriangle = p.shape === 'triangle';
        const isCircle = p.shape === 'circle';
        const isStrip = p.shape === 'strip';
        
        const style: React.CSSProperties = {
          position: 'absolute',
          width: isTriangle ? 0 : isStrip ? p.size * 2 : p.size,
          height: isTriangle ? 0 : isStrip ? p.size * 0.4 : p.size,
          backgroundColor: isTriangle ? 'transparent' : p.color,
          borderRadius: isCircle ? '50%' : isTriangle ? '0' : '2px',
          borderLeft: isTriangle ? `${p.size / 2}px solid transparent` : undefined,
          borderRight: isTriangle ? `${p.size / 2}px solid transparent` : undefined,
          borderBottom: isTriangle ? `${p.size}px solid ${p.color}` : undefined,
        };

        return (
          <motion.div
            key={p.id}
            initial={{ 
              x: p.startX, 
              y: p.startY, 
              rotate: p.keyframesRotate[0], 
              scale: p.keyframesScale[0], 
              opacity: 1 
            }}
            animate={{
              x: p.keyframesX,
              y: p.keyframesY,
              rotate: p.keyframesRotate,
              scale: p.keyframesScale,
              opacity: [1, 1, 0.9, 0],
            }}
            transition={{
              duration: p.duration,
              ease: 'easeOut',
              delay: p.delay,
            }}
            style={style}
          />
        );
      })}
    </div>
  );
}
