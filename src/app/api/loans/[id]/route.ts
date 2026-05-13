import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const loan = await prisma.loanApplication.findUnique({
    where: { id: params.id },
    include: { documents: true, business: true },
  });
  if (!loan) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (
    session.user.role !== "ADMIN" &&
    loan.business.userId !== session.user.id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ loan });
}
