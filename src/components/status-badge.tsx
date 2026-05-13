import { Badge } from "@/components/ui/badge";
import type { LoanStatus } from "@prisma/client";

const map: Record<LoanStatus, { v: any; label: string }> = {
  PENDING: { v: "secondary", label: "Pending" },
  UNDER_REVIEW: { v: "info", label: "Under review" },
  NEEDS_DOCUMENTS: { v: "warning", label: "Needs documents" },
  APPROVED: { v: "success", label: "Approved" },
  REJECTED: { v: "destructive", label: "Rejected" },
};

export function StatusBadge({ status }: { status: LoanStatus }) {
  const m = map[status];
  return <Badge variant={m.v}>{m.label}</Badge>;
}
