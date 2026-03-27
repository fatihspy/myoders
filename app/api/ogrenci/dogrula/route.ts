import { prisma } from "@/lib/prisma";
import { Program } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { ogrenciNo, tcKimlik, program, yeniSifre } = await req.json();

  if (!ogrenciNo || !tcKimlik || !program || !yeniSifre) {
    return Response.json({ error: "Tüm alanlar gerekli." }, { status: 400 });
  }

  if (yeniSifre.length < 8) {
    return Response.json({ error: "Şifre en az 8 karakter olmalı." }, { status: 400 });
  }

  const ogrenci = await prisma.ogrenci.findUnique({
    where: { ogrenciNo },
  });

  if (!ogrenci) {
    return Response.json(
      { error: "Öğrenci numarası sistemde bulunamadı. Bölüm sekreterliğiyle iletişime geçin." },
      { status: 404 }
    );
  }

  if (ogrenci.tcKimlik !== tcKimlik) {
    return Response.json({ error: "T.C. kimlik numarası eşleşmiyor." }, { status: 400 });
  }

  if (ogrenci.program !== (program as Program)) {
    return Response.json({ error: "Program bilgisi eşleşmiyor." }, { status: 400 });
  }

  const hashedSifre = await bcrypt.hash(yeniSifre, 10);

  await prisma.ogrenci.update({
    where: { ogrenciNo },
    data: { sifre: hashedSifre },
  });

  return Response.json({ success: true });
}
