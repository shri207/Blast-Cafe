import React, { useMemo } from 'react';

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

export const FlameSparkles: React.FC<{ count?: number; className?: string }> = ({
  count = 18,
  className = '',
}) => {
  const particles = useMemo(() => {
    const colors = ['#FF5500', '#FFD700', '#FF2A2A', '#FFA500', '#FF8C00'];
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      list.push({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${30 + Math.random() * 70}%`,
        size: 2 + Math.random() * 4,
        duration: 2.5 + Math.random() * 3.5,
        delay: Math.random() * 3,
        opacity: 0.3 + Math.random() * 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    return list;
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-spark"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
};
