import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function LoansListPage() {
  const session = (await getServerSession(authOptions))!;
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  const loans = business
    ? await prisma.loanApplication.findMany({
        where: { businessId: business.id },
        orderBy: { createdAt: "desc" },
      })
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My applications</h1>
        <Button asChild><Link href="/dashboard/loans/new">New application</Link></Button>
      </div>
      <Card>
        <CardContent className="p-0">
          {loans.length === 0 ? (
            <div className="p-8 text-sm text-muted-foreground">No applications yet.</div>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>Submitted</TH>
                  <TH>Amount</TH>
                  <TH>Tenure</TH>
                  <TH>Purpose</TH>
                  <TH>Status</TH>
                  <TH></TH>
                </TR>
              </THead>
              <TBody>
                {loans.map((l) => (
                  <TR key={l.id}>
                    <TD>{formatDate(l.createdAt)}</TD>
                    <TD className="font-medium">{formatCurrency(l.amount)}</TD>
                    <TD>{l.tenureMonths} months</TD>
                    <TD className="capitalize">{l.purpose.replace(/_/g, " ").toLowerCase()}</TD>
                    <TD><StatusBadge status={l.status} /></TD>
                    <TD>
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/dashboard/loans/${l.id}`}>Open</Link>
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
