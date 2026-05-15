import React, { useEffect, useRef } from 'react';

// Reusable Interactive Grid Background Component
interface InteractiveGridBackgroundProps {
  gridSize?: number;
  gridColor?: string;
  revealRadius?: number;
  className?: string;
}

const InteractiveGridBackground: React.FC<InteractiveGridBackgroundProps> = ({
  gridSize = 30,
  gridColor = '#6b7280',
  revealRadius = 200,
  className = ''
}) => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (bgRef.current) {
        bgRef.current.style.setProperty('--x', `${e.clientX}px`);
        bgRef.current.style.setProperty('--y', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const gridStyle: React.CSSProperties = {
    backgroundImage: `
      linear-gradient(to right, ${gridColor} 1px, transparent 1px),
      linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
    `,
    backgroundSize: `${gridSize}px ${gridSize}px`,
    maskImage: `radial-gradient(circle ${revealRadius}px at var(--x, 50%) var(--y, 50%), black 0%, transparent 100%)`,
    WebkitMaskImage: `radial-gradient(circle ${revealRadius}px at var(--x, 50%) var(--y, 50%), black 0%, transparent 100%)`,
    pointerEvents: 'none' as const
  };

  return (
    <div
      ref={bgRef}
      className={`fixed inset-0 z-0 ${className}`}
      style={gridStyle}
    />
  );
};
export default InteractiveGridBackground;