import React, { useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  lift?: number;
  glareOpacity?: number;
  onClick?: () => void;
}

/**
 * Lightweight, GPU-composited 3D perspective card with subtle pointer tilt
 * and satin specular glint. Automatically disables pointer tilt on touch devices
 * and when prefers-reduced-motion is enabled.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className,
  maxTilt = 4.5,
  perspective = 1100,
  lift = 4,
  glareOpacity = 0.28,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const enabledRef = useRef<boolean>(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabledRef.current = canHover && !reduced;

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!enabledRef.current) return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      const rotateY = (px - 0.5) * 2 * maxTilt;
      const rotateX = (0.5 - py) * 2 * maxTilt;

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.transition = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, ${-lift}px, 0)`;

        if (glareRef.current) {
          glareRef.current.style.opacity = String(glareOpacity);
          glareRef.current.style.background = `radial-gradient(340px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.72), rgba(192, 132, 252, 0.14) 42%, transparent 72%)`;
        }
      });
    },
    [maxTilt, perspective, lift, glareOpacity],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = cardRef.current;
    if (el) {
      el.style.transition = 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)`;
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  }, [perspective]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('relative [transform-style:preserve-3d] will-change-transform', className)}
    >
      <span
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
};

export default TiltCard3D;
