"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar({
  items,
  accent,
}: {
  items: { href: string; label: string }[];
  accent?: string;
}) {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r bg-card">
      <div className="h-16 px-6 flex items-center gap-2 border-b">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Landmark className="h-5 w-5 text-primary" />
          Finnowell
        </Link>
        {accent && (
          <span className="ml-auto text-xs rounded bg-primary/10 text-primary px-2 py-0.5">
            {accent}
          </span>
        )}
      </div>
      <nav className="p-4 space-y-1">
        {items.map((it) => {
          const active =
            pathname === it.href ||
            (it.href !== "/dashboard" &&
              it.href !== "/admin" &&
              pathname.startsWith(it.href));
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "block rounded-md px-3 py-2 text-sm",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {it.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
