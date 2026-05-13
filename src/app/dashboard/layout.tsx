import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?from=/dashboard");
  if (session.user.role === "ADMIN") redirect("/admin");

  const items = [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/loans", label: "Applications" },
    { href: "/dashboard/loans/new", label: "Apply for loan" },
    { href: "/dashboard/business", label: "Business profile" },
  ];

  return (
    <div className="min-h-screen flex bg-secondary/30">
      <Sidebar items={items} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar user={session.user} />
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
