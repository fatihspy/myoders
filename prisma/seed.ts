import { PrismaClient, Program } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seed başlıyor...");

  // Öğretmenler
  const ogretmen1 = await prisma.ogretmen.upsert({
    where: { sicilNo: "OG-2019-0001" },
    update: {},
    create: {
      sicilNo: "OG-2019-0001",
      adSoyad: "Elif Şahin",
      unvan: "Öğr. Gör.",
      program: Program.BILGISAYAR_TEKNOLOJILERI,
      sifre: await bcrypt.hash("sifre123", 10),
    },
  });

  const ogretmen2 = await prisma.ogretmen.upsert({
    where: { sicilNo: "OG-2020-0002" },
    update: {},
    create: {
      sicilNo: "OG-2020-0002",
      adSoyad: "Selin Arslan",
      unvan: "Öğr. Gör.",
      program: Program.MUHASEBE_VERGI,
      sifre: await bcrypt.hash("sifre123", 10),
    },
  });

  // Kurslar
  const kurs1 = await prisma.kurs.upsert({
    where: { id: "kurs-web-tasarim" },
    update: {},
    create: {
      id: "kurs-web-tasarim",
      baslik: "Web Tasarımı",
      aciklama: "HTML, CSS ve JavaScript ile modern web sayfaları tasarlayın.",
      program: Program.BILGISAYAR_TEKNOLOJILERI,
      ogretmenId: ogretmen1.id,
      yayinda: true,
    },
  });

  // Dersler
  const dersler = [
    { baslik: "HTML Temelleri", sure: 18, sira: 1 },
    { baslik: "CSS Giriş", sure: 22, sira: 2 },
    { baslik: "Flexbox Layout", sure: 25, sira: 3 },
    { baslik: "Grid Sistemi", sure: 20, sira: 4 },
    { baslik: "JavaScript Temelleri", sure: 35, sira: 5 },
  ];

  for (const ders of dersler) {
    await prisma.ders.upsert({
      where: { id: `ders-${ders.sira}-${kurs1.id}` },
      update: {},
      create: {
        id: `ders-${ders.sira}-${kurs1.id}`,
        kursId: kurs1.id,
        baslik: ders.baslik,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        sure: ders.sure,
        sira: ders.sira,
      },
    });
  }

  // Test öğrencisi
  await prisma.ogrenci.upsert({
    where: { ogrenciNo: "2023104056" },
    update: {},
    create: {
      ogrenciNo: "2023104056",
      tcKimlik: "12345678901",
      adSoyad: "Ahmet Kaya",
      program: Program.BILGISAYAR_TEKNOLOJILERI,
      sifre: await bcrypt.hash("sifre123", 10),
    },
  });

  const kurs2 = await prisma.kurs.upsert({
    where: { id: "kurs-muhasebe" },
    update: {},
    create: {
      id: "kurs-muhasebe",
      baslik: "Muhasebe Temelleri",
      aciklama: "Temel muhasebe kavramları ve uygulamaları.",
      program: Program.MUHASEBE_VERGI,
      ogretmenId: ogretmen2.id,
      yayinda: true,
    },
  });

  const muhasebeDersler = [
    { baslik: "Muhasebeye Giriş", sure: 20, sira: 1 },
    { baslik: "Hesap Planı", sure: 25, sira: 2 },
    { baslik: "Bilanço", sure: 30, sira: 3 },
  ];

  for (const ders of muhasebeDersler) {
    await prisma.ders.upsert({
      where: { id: `ders-${ders.sira}-${kurs2.id}` },
      update: {},
      create: {
        id: `ders-${ders.sira}-${kurs2.id}`,
        kursId: kurs2.id,
        baslik: ders.baslik,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        sure: ders.sure,
        sira: ders.sira,
      },
    });
  }

  console.log("✅ Seed tamamlandı!");
  console.log("👤 Test öğrencisi: 2023104056 / sifre123");
  console.log("👩‍🏫 Test öğretmeni: OG-2019-0001 / sifre123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
