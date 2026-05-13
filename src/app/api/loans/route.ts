import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { loanSchema } from "@/lib/validators";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  if (!business) return NextResponse.json({ loans: [] });
  const loans = await prisma.loanApplication.findMany({
    where: { businessId: business.id },
    orderBy: { createdAt: "desc" },
    include: { documents: true },
  });
  return NextResponse.json({ loans });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  if (!business) {
    return NextResponse.json(
      { error: "Complete business profile first" },
      { status: 400 }
    );
  }
  try {
    const body = await req.json();
    const data = loanSchema.parse(body);
    const loan = await prisma.loanApplication.create({
      data: {
        businessId: business.id,
        amount: data.amount,
        tenureMonths: data.tenureMonths,
        purpose: data.purpose,
        notes: data.notes || null,
      },
    });
    return NextResponse.json({ loan }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Failed to create loan" },
      { status: 400 }
    );
  }
}
