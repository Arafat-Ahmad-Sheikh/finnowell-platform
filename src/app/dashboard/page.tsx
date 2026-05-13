import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function DashboardOverview() {
  const session = (await getServerSession(authOptions))!;
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
    include: { loans: { orderBy: { createdAt: "desc" } } },
  });

  if (!business) {
    return (
      <div className="space-y-6 max-w-2xl">
        <h1 className="text-2xl font-semibold">Welcome, {session.user.name}</h1>
        <Card>
          <CardHeader><CardTitle>Complete your business profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Before you can apply for a loan, we need a few details about your business.
            </p>
            <Button asChild><Link href="/dashboard/business">Start onboarding</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const total = business.loans.length;
  const approved = business.loans.filter((l) => l.status === "APPROVED").length;
  const pending = business.loans.filter((l) => l.status !== "APPROVED" && l.status !== "REJECTED").length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Overview</h1>
          <p className="text-sm text-muted-foreground">{business.companyName}</p>
        </div>
        <Button asChild><Link href="/dashboard/loans/new">New application</Link></Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Stat label="Total applications" value={total.toString()} />
        <Stat label="Approved" value={approved.toString()} />
        <Stat label="In progress" value={pending.toString()} />
      </div>

      <Card>
        <CardHeader><CardTitle>Recent applications</CardTitle></CardHeader>
        <CardContent>
          {business.loans.length === 0 ? (
            <p className="text-sm text-muted-foreground">No applications yet.</p>
          ) : (
            <ul className="divide-y">
              {business.loans.slice(0, 5).map((l) => (
                <li key={l.id} className="py-3 flex items-center justify-between">
                  <div>
                    <Link href={`/dashboard/loans/${l.id}`} className="font-medium hover:underline">
                      {formatCurrency(l.amount)} · {l.tenureMonths}m
                    </Link>
                    <div className="text-xs text-muted-foreground">{formatDate(l.createdAt)}</div>
                  </div>
                  <StatusBadge status={l.status} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="mt-2 text-3xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  );
}
