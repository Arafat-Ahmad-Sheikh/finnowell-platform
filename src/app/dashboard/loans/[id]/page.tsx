import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { DocumentUploader } from "@/components/upload/document-uploader";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText } from "lucide-react";

export default async function LoanDetailPage({ params }: { params: { id: string } }) {
  const session = (await getServerSession(authOptions))!;
  const loan = await prisma.loanApplication.findUnique({
    where: { id: params.id },
    include: { documents: { orderBy: { uploadedAt: "desc" } }, business: true },
  });
  if (!loan) notFound();
  if (session.user.role !== "ADMIN" && loan.business.userId !== session.user.id) notFound();

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{formatCurrency(loan.amount)}</h1>
          <p className="text-sm text-muted-foreground">
            {loan.tenureMonths} months · {loan.purpose.replace(/_/g, " ").toLowerCase()}
          </p>
        </div>
        <StatusBadge status={loan.status} />
      </div>

      {loan.adminNote && (
        <Card>
          <CardHeader><CardTitle className="text-base">Reviewer note</CardTitle></CardHeader>
          <CardContent><p className="text-sm">{loan.adminNote}</p></CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Application details</CardTitle>
          <CardDescription>Submitted on {formatDate(loan.createdAt)}</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
          <Info label="Company" value={loan.business.companyName} />
          <Info label="GST" value={loan.business.gstNumber} />
          <Info label="PAN" value={loan.business.panNumber} />
          <Info label="Annual turnover" value={formatCurrency(loan.business.annualTurnover)} />
          {loan.notes && <Info label="Notes" value={loan.notes} className="md:col-span-2" />}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
          <CardDescription>Upload supporting documents for your application.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <DocumentUploader loanId={loan.id} />
          {loan.documents.length > 0 && (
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
