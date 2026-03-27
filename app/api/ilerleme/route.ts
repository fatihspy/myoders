import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "OGRENCI") {
    return Response.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { dersId } = await req.json();
  const userId = (session.user as any).id;

  if (!dersId) {
    return Response.json({ error: "dersId gerekli." }, { status: 400 });
  }

  // İlerleme kaydet
  await prisma.ilerleme.upsert({
    where: { ogrenciId_dersId: { ogrenciId: userId, dersId } },
    update: { izlendi: true },
    create: { ogrenciId: userId, dersId, izlendi: true },
  });

  // Kurs tamamlandı mı kontrol et
  const ders = await prisma.ders.findUnique({
    where: { id: dersId },
    select: { kursId: true },
  });

  if (!ders) return Response.json({ error: "Ders bulunamadı." }, { status: 404 });

  const kursId = ders.kursId;

  const toplamDers = await prisma.ders.count({ where: { kursId } });
  const izlenenDers = await prisma.ilerleme.count({
    where: {
      ogrenciId: userId,
      ders: { kursId },
      izlendi: true,
    },
  });

  if (toplamDers === izlenenDers && toplamDers > 0) {
    // Otomatik sertifika oluştur
    await prisma.sertifika.upsert({
      where: { ogrenciId_kursId: { ogrenciId: userId, kursId } },
      update: {},
      create: { ogrenciId: userId, kursId },
    });
    return Response.json({ tamamlandi: true, sertifikaVerildi: true });
  }

  return Response.json({ tamamlandi: false, sertifikaVerildi: false });
}
