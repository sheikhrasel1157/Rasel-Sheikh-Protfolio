import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface LiquidCardProps {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
  interactive?: boolean;
  onClick?: () => void;
}

export default function LiquidCard({
  children,
  className = '',
  tiltStrength = 6,
  interactive = true,
  onClick,
}: LiquidCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Normalized mouse position for subtle 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring physics for clean, dampened tilt
  const springX = useSpring(x, { damping: 24, stiffness: 260 });
  const springY = useSpring(y, { damping: 24, stiffness: 260 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [tiltStrength, -tiltStrength]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-tiltStrength, tiltStrength]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactive) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    x.set((px / rect.width) - 0.5);
    y.set((py / rect.height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 shadow-md ${className}`}
      style={{
        rotateX: interactive ? rotateX : 0,
        rotateY: interactive ? rotateY : 0,
        transformStyle: 'preserve-3d',
        backgroundColor: 'var(--theme-card-bg)',
        borderColor: 'var(--theme-card-border)',
        color: 'var(--theme-text)',
      }}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
}
