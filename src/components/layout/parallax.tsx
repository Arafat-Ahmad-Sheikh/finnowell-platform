"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Parallax({
  children,
  speed = 1,
  id = "parallax",
}: {
  children: React.ReactNode;
  speed?: number;
  id?: string;
}) {
  const trigger = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const y = trigger.current!.offsetHeight * speed * 0.1;
    const setY = gsap.quickSetter(target.current!, "y", "px");

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: id,
        trigger: trigger.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          setY(self.progress * y);
        },
      });
    });
    return () => ctx.revert();
  }, [id, speed]);

  return (
    <div ref={trigger} className="relative overflow-hidden">
      <div ref={target}>{children}</div>
    </div>
  );
}
