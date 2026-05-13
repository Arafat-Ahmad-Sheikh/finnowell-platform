import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";
import { documentTypeEnum } from "@/lib/validators";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/png", "image/jpeg", "image/webp"];

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const loanId = form.get("loanId") as string | null;
    const type = documentTypeEnum.parse(form.get("type"));

    if (!file || !loanId) {
      return NextResponse.json({ error: "Missing file or loanId" }, { status: 400 });
    }
    if (!ALLOWED.includes(file.type)) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File exceeds 10MB" }, { status: 400 });
    }

    const loan = await prisma.loanApplication.findUnique({
      where: { id: loanId },
      include: { business: true },
    });
    if (!loan) return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    if (
      session.user.role !== "ADMIN" &&
      loan.business.userId !== session.user.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const result = await uploadBufferToCloudinary(buf, `finnowell/${loanId}`);

    const doc = await prisma.document.create({
      data: {
        loanId,
        type,
        url: result.secure_url,
        publicId: result.public_id,
        fileName: file.name,
        bytes: result.bytes,
        format: result.format,
      },
    });

    return NextResponse.json({ document: doc }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Upload failed" },
      { status: 400 }
    );
  }
}
