import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";

export default async function AdminOverview() {
  const [total, pending, review, needs, approved, rejected] = await Promise.all([
    prisma.loanApplication.count(),
    prisma.loanApplication.count({ where: { status: "PENDING" } }),
    prisma.loanApplication.count({ where: { status: "UNDER_REVIEW" } }),
    prisma.loanApplication.count({ where: { status: "NEEDS_DOCUMENTS" } }),
    prisma.loanApplication.count({ where: { status: "APPROVED" } }),
    prisma.loanApplication.count({ where: { status: "REJECTED" } }),
  ]);

  const stats = [
    { label: "Total", value: total },
    { label: "Pending", value: pending },
    { label: "Under review", value: review },
    { label: "Needs documents", value: needs },
    { label: "Approved", value: approved },
    { label: "Rejected", value: rejected },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Admin overview</h1>
        <p className="text-sm text-muted-foreground">All applications across the platform.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">{s.label}</div>
              <div className="mt-2 text-2xl font-semibold">{s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
