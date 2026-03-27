import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Program } from "@prisma/client";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const program = searchParams.get("program");

  const kurslar = await prisma.kurs.findMany({
    where: {
      yayinda: true,
      ...(program ? { program: program as Program } : {}),
    },
    include: {
      ogretmen: true,
      dersler: true,
      _count: { select: { kayitlar: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(kurslar);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "OGRETMEN") {
    return Response.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { baslik, aciklama, program } = await req.json();
  const userId = (session.user as any).id;

  if (!baslik || !program) {
    return Response.json({ error: "Baslik ve program gerekli." }, { status: 400 });
  }

  const kurs = await prisma.kurs.create({
    data: {
      baslik,
      aciklama,
      program: program as Program,
      ogretmenId: userId,
      yayinda: false,
    },
  });

  return Response.json(kurs, { status: 201 });
}
