import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { businessSchema } from "@/lib/validators";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
  });
  return NextResponse.json({ business });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const data = businessSchema.parse(body);
    const business = await prisma.business.upsert({
      where: { userId: session.user.id },
      update: data,
      create: { ...data, userId: session.user.id },
    });
    return NextResponse.json({ business });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Failed to save business" },
      { status: 400 }
    );
  }
}
