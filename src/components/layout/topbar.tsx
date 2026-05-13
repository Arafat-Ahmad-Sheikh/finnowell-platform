"use client";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export function TopBar({ user }: { user: { name: string; email: string; role: string } }) {
  return (
    <header className="h-16 border-b bg-card px-6 flex items-center justify-between">
      <div className="text-sm">
        <div className="font-medium">{user.name}</div>
        <div className="text-xs text-muted-foreground">{user.email} · {user.role}</div>
      </div>
      <Button size="sm" variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
        <LogOut className="h-4 w-4" /> Sign out
      </Button>
    </header>
  );
}
