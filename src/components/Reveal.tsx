import React from 'react';
import { motion } from 'framer-motion';
import { useScrollDirection } from '../hooks/useScrollDirection';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export default function Reveal({
  children,
  delay = 0,
  className = '',
  yOffset = 28,
}: RevealProps) {
  const { direction } = useScrollDirection();

  // If scrolling down, enter from bottom (+yOffset), exit to top (-yOffset)
  // If scrolling up, enter from top (-yOffset), exit to bottom (+yOffset)
  const initialY = direction === 'down' ? yOffset : -yOffset;
  const exitY = direction === 'down' ? -yOffset : yOffset;

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: initialY,
        filter: 'blur(8px)',
        scale: 0.985,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: exitY,
        filter: 'blur(6px)',
        scale: 0.985,
      }}
      viewport={{
        once: false,
        amount: 0.12,
        margin: '-50px 0px -50px 0px',
      }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1], // Smooth Apple-style fluid damping
      }}
    >
      {children}
    </motion.div>
  );
}
