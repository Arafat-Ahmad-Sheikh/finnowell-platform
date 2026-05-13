import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?from=/admin");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const items = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/loans", label: "All applications" },
  ];

  return (
    <div className="min-h-screen flex bg-secondary/30">
      <Sidebar items={items} accent="Admin" />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar user={session.user} />
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
