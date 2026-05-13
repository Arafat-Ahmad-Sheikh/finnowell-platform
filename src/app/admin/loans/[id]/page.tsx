import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { StatusUpdater } from "@/components/forms/status-updater";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText } from "lucide-react";

export default async function AdminLoanDetail({ params }: { params: { id: string } }) {
  const loan = await prisma.loanApplication.findUnique({
    where: { id: params.id },
    include: {
      documents: { orderBy: { uploadedAt: "desc" } },
      business: { include: { user: true } },
    },
  });
  if (!loan) notFound();

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{loan.business.companyName}</h1>
          <p className="text-sm text-muted-foreground">
            {loan.business.user.email} · submitted {formatDate(loan.createdAt)}
          </p>
        </div>
        <StatusBadge status={loan.status} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>Application</CardTitle></CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
              <Info label="Loan amount" value={formatCurrency(loan.amount)} />
              <Info label="Tenure" value={`${loan.tenureMonths} months`} />
              <Info label="Purpose" value={loan.purpose.replace(/_/g, " ")} />
              <Info label="Annual turnover" value={formatCurrency(loan.business.annualTurnover)} />
              <Info label="GST" value={loan.business.gstNumber} />
              <Info label="PAN" value={loan.business.panNumber} />
              <Info label="Business type" value={loan.business.businessType.replace(/_/g, " ")} />
              <Info label="Phone" value={loan.business.contactPhone} />
              <Info
                label="Address"
                value={`${loan.business.addressLine}, ${loan.business.city}, ${loan.business.state} - ${loan.business.pincode}`}
                className="md:col-span-2"
              />
              {loan.notes && <Info label="Applicant notes" value={loan.notes} className="md:col-span-2" />}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
            <CardContent>
              {loan.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
              ) : (
                <ul className="divide-y border rounded-lg">
                  {loan.documents.map((d) => (
                    <li key={d.id} className="p-3 flex items-center gap-3">
                      <FileText className="h-4 w-4 text-primary shrink-0" />
                      <div className="flex-1 min-w-0">
                        <a href={d.url} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline truncate block">
                          {d.fileName}
                        </a>
                        <div className="text-xs text-muted-foreground">
                          {d.type.replace(/_/g, " ")} · {(d.bytes / 1024).toFixed(0)} KB · {formatDate(d.uploadedAt)}
                        </div>
                      </div>
                      <Link href={d.url} target="_blank" className="text-xs text-primary hover:underline">View</Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Decision</CardTitle>
              <CardDescription>Update status and leave a note for the applicant.</CardDescription>
            </CardHeader>
            <CardContent>
              <StatusUpdater
                loanId={loan.id}
                initialStatus={loan.status}
                initialNote={loan.adminNote}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
