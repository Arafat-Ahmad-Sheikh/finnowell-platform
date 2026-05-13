"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const xTo = gsap.quickTo(cursor.current, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(cursor.current, "y", { duration: 0.6, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={cursor}
      className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-50 hidden md:block"
    />
  );
}
