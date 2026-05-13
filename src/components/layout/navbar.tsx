"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Landmark, LogOut } from "lucide-react";

export function Navbar() {
  const { data: session } = useSession();
  const role = session?.user?.role;
  const dashHref = role === "ADMIN" ? "/admin" : "/dashboard";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b bg-background/80 backdrop-blur" : "border-b-transparent"
      }`}
    >
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Landmark className="h-5 w-5 text-primary" />
          Finnowell
        </Link>
        <nav
          className={`hidden md:flex items-center gap-8 text-sm ${
            scrolled ? "text-muted-foreground" : "text-white/80"
          }`}
        >
          <Link
            href="/#how"
            className={`hover:text-foreground ${!scrolled && "hover:text-white"}`}
          >
            How it works
          </Link>
          <Link
            href="/#features"
            className={`hover:text-foreground ${!scrolled && "hover:text-white"}`}
          >
            Features
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {session ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href={dashHref}>Dashboard</Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <Button asChild size="sm" variant="ghost">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
