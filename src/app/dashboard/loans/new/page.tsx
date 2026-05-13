import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LoanForm } from "@/components/forms/loan-form";

export default async function NewLoanPage() {
  const session = (await getServerSession(authOptions))!;
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  if (!business) redirect("/dashboard/business");
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-semibold">Apply for a loan</h1>
      <LoanForm />
    </div>
  );
}
