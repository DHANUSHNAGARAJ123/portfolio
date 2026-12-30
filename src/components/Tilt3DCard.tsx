import { useState, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  accentColor?: string;
  maxTilt?: number;
  onClick?: () => void;
}

export function Tilt3DCard({
  children,
  className = '',
  style,
  accentColor = '#38bdf8',
  maxTilt = 8,
  onClick,
}: Tilt3DCardProps) {
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  return (
    <div
      onClick={onClick}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ ...style, transform, transformStyle: 'preserve-3d' }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * maxTilt * 2;
        const rotX = (0.5 - py) * maxTilt * 2;
        setTransform(
          `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px)`
        );
        setGlare({ x: px * 100, y: py * 100, opacity: 0.14 });
      }}
      onPointerLeave={() => {
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
        setGlare((prev) => ({ ...prev, opacity: 0 }));
      }}
    >
      {children}
      {/* Subtle dynamic specular highlight sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-sm transition-opacity duration-200"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, ${accentColor}, transparent 60%)`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}
