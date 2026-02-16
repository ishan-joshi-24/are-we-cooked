"use client";

import { useEffect, useRef } from "react";

export function FireBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const embers: HTMLDivElement[] = [];
    const EMBER_COUNT = 15;

    for (let i = 0; i < EMBER_COUNT; i++) {
      const ember = document.createElement("div");
      ember.className = "ember";
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.animationDuration = `${6 + Math.random() * 8}s`;
      ember.style.animationDelay = `${Math.random() * 10}s`;
      ember.style.width = `${2 + Math.random() * 4}px`;
      ember.style.height = ember.style.width;
      ember.style.opacity = `${0.3 + Math.random() * 0.4}`;
      container.appendChild(ember);
      embers.push(ember);
    }

    return () => {
      embers.forEach((e) => e.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial glow at the bottom */}
      <div className="fire-glow absolute -bottom-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-orange-600/10 blur-3xl" />
    </div>
  );
}
