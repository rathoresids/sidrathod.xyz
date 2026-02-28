"use client";

import { useRef, useState, useCallback } from "react";

interface CursorGlowProps {
  children: React.ReactNode;
}

export function CursorGlow({ children }: CursorGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: position.x,
          top: position.y,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(52,211,153,0.04) 0%, transparent 70%)",
          opacity: visible ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}
