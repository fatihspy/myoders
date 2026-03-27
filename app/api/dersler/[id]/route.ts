import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "OGRENCI") {
    return Response.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { kursId } = await req.json();
  const userId = (session.user as any).id;

  if (!kursId) {
    return Response.json({ error: "kursId gerekli." }, { status: 400 });
  }

  try {
    const kayit = await prisma.kayit.create({
      data: { ogrenciId: userId, kursId },
    });
    return Response.json(kayit, { status: 201 });
  } catch {
    return Response.json({ error: "Zaten kayıtlısın." }, { status: 409 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "OGRENCI") {
    return Response.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { kursId } = await req.json();
  const userId = (session.user as any).id;

  await prisma.kayit.deleteMany({
    where: { ogrenciId: userId, kursId },
  });

  return Response.json({ success: true });
}
