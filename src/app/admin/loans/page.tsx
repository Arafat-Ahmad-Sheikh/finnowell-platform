import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { LoanStatus } from "@prisma/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";

const STATUSES: (LoanStatus | "ALL")[] = [
  "ALL",
  "PENDING",
  "UNDER_REVIEW",
  "NEEDS_DOCUMENTS",
  "APPROVED",
  "REJECTED",
];

export default async function AdminLoansPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const filter = (searchParams.status as LoanStatus | undefined) ?? undefined;
  const loans = await prisma.loanApplication.findMany({
    where: filter ? { status: filter } : undefined,
    orderBy: { createdAt: "desc" },
    include: { business: { include: { user: true } } },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">All applications</h1>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => {
          const active = (s === "ALL" && !filter) || s === filter;
          const href = s === "ALL" ? "/admin/loans" : `/admin/loans?status=${s}`;
          return (
            <Button
              key={s}
              asChild
              size="sm"
              variant={active ? "default" : "outline"}
            >
              <Link href={href}>{s.replace(/_/g, " ").toLowerCase()}</Link>
            </Button>
          );
        })}
      </div>
      <Card>
        <CardContent className="p-0">
          {loans.length === 0 ? (
            <div className="p-8 text-sm text-muted-foreground">No applications.</div>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>Business</TH>
                  <TH>Amount</TH>
                  <TH>Tenure</TH>
                  <TH>Submitted</TH>
                  <TH>Status</TH>
                  <TH></TH>
                </TR>
              </THead>
              <TBody>
                {loans.map((l) => (
                  <TR key={l.id}>
                    <TD>
                      <div className="font-medium">{l.business.companyName}</div>
                      <div className="text-xs text-muted-foreground">{l.business.user.email}</div>
                    </TD>
                    <TD>{formatCurrency(l.amount)}</TD>
                    <TD>{l.tenureMonths}m</TD>
                    <TD>{formatDate(l.createdAt)}</TD>
                    <TD><StatusBadge status={l.status} /></TD>
                    <TD>
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/admin/loans/${l.id}`}>Review</Link>
                      </Button>
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
