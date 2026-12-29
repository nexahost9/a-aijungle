import React, { useCallback, useState } from 'react';

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Moldura 3D interativa leve (GPU compositor only: transform + opacity).
 * Respeita prefers-reduced-motion via CSS (.tilt-card).
 */
export function TiltFrame({
  children,
  className = '',
  maxTilt = 6,
}: TiltFrameProps) {
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  );
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;
      setTransform(
        `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`
      );
      setGlow({ x: px * 100, y: py * 100, opacity: 0.22 });
    },
    [maxTilt]
  );

  const handleLeave = useCallback(() => {
    setTransform(
      'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    );
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <div
      className={`tilt-card relative will-change-transform ${className}`}
      style={{
        transform,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          opacity: glow.opacity,
          transition: 'opacity 220ms ease',
          background: `radial-gradient(28rem circle at ${glow.x}% ${glow.y}%, rgba(192, 132, 252, 0.45), transparent 55%)`,
        }}
      />
    </div>
  );
}
