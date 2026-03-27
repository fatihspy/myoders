import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "OGRETMEN") {
    return Response.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { baslik, videoUrl, sure, sira, kursId } = await req.json();

  if (!baslik || !videoUrl || !sure || !sira || !kursId) {
    return Response.json({ error: "Tüm alanlar gerekli." }, { status: 400 });
  }

  // Kurs bu öğretmene mi ait?
  const kurs = await prisma.kurs.findFirst({
    where: { id: kursId, ogretmenId: (session.user as any).id },
  });

  if (!kurs) {
    return Response.json({ error: "Kurs bulunamadı." }, { status: 404 });
  }

  const ders = await prisma.ders.create({
    data: {
      kursId,
      baslik,
      videoUrl,
      sure: parseInt(sure),
      sira: parseInt(sira),
    },
  });

  // Kurs yayında değilse yayınla
  if (!kurs.yayinda) {
    await prisma.kurs.update({
      where: { id: kursId },
      data: { yayinda: true },
    });
  }

  return Response.json(ders, { status: 201 });
}
