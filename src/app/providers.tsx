"use client";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { CustomCursor } from "@/components/layout/custom-cursor";

export function Providers({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  return (
    <SessionProvider>
      <CustomCursor />
      {children}
      <Toaster />
    </SessionProvider>
  );
}
