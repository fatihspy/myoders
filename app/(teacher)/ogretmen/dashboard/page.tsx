import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function OgretmenDashboard() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const ogretmen = await prisma.ogretmen.findUnique({
    where: { id: userId },
    include: {
      kurslar: {
        include: {
          dersler: true,
          kayitlar: true,
          sertifikalar: true,
        },
      },
    },
  });

  if (!ogretmen) return null;

  const toplamOgrenci = ogretmen.kurslar.reduce((t, k) => t + k.kayitlar.length, 0);
  const toplamSertifika = ogretmen.kurslar.reduce((t, k) => t + k.sertifikalar.length, 0);
  const aktifKurs = ogretmen.kurslar.filter((k) => k.yayinda).length;

  // Son aktiviteler (sertifikalar)
  const sonSertifikalar = await prisma.sertifika.findMany({
    where: { kurs: { ogretmenId: userId } },
    include: { ogrenci: true, kurs: true },
    orderBy: { verildiAt: "desc" },
    take: 5,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-gray-900">
          Hoşgeldin, {ogretmen.unvan} {ogretmen.adSoyad.split(" ").pop()} 👋
        </h1>
        <p className="text-sm text-gray-500 mt-1">Sicil: {ogretmen.sicilNo}</p>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Toplam öğrenci</p>
          <p className="text-2xl font-medium text-gray-900">{toplamOgrenci}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Aktif kurs</p>
          <p className="text-2xl font-medium text-gray-900">{aktifKurs}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Verilen sertifika</p>
          <p className="text-2xl font-medium text-gray-900">{toplamSertifika}</p>
        </div>
      </div>

      {/* Hızlı erişim */}
      <div className="flex gap-3 mb-8">
        <Link
          href="/ogretmen/yukle"
          className="px-4 py-2 bg-[#1D9E75] text-white rounded-lg text-sm hover:bg-[#0F6E56] transition-colors"
        >
          + Yeni ders ekle
        </Link>
        <Link
          href="/ogretmen/derslerim"
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          Kurslarım
        </Link>
        <Link
          href="/ogretmen/ogrenciler"
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          Öğrenciler
        </Link>
      </div>

      {/* Son sertifikalar */}
      <h2 className="text-base font-medium text-gray-900 mb-4">Son aktivite</h2>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {sonSertifikalar.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">Henüz sertifika verilmedi.</p>
        ) : (
          sonSertifikalar.map((s, i) => (
            <div
              key={s.id}
              className={`flex items-center gap-3 px-5 py-3.5 ${i < sonSertifikalar.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className="w-8 h-8 rounded-full bg-[#E1F5EE] flex items-center justify-center text-xs font-medium text-[#0F6E56] flex-shrink-0">
                {s.ogrenci.adSoyad.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{s.ogrenci.adSoyad}</p>
                <p className="text-xs text-gray-500">{s.kurs.baslik} · Sertifika kazandı</p>
              </div>
              <p className="text-xs text-gray-400">
                {new Date(s.verildiAt).toLocaleDateString("tr-TR")}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
