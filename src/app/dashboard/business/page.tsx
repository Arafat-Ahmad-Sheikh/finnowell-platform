import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BusinessForm } from "@/components/forms/business-form";

export default async function BusinessProfilePage() {
  const session = (await getServerSession(authOptions))!;
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold">Business profile</h1>
        <p className="text-sm text-muted-foreground">
          We'll use this for KYC checks and your loan applications.
        </p>
      </div>
      <BusinessForm defaultValues={business ?? undefined} />
    </div>
  );
}
