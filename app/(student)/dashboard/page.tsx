import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { PROGRAM_ETIKETLERI } from "@/lib/sabitler";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const ogrenci = await prisma.ogrenci.findUnique({
    where: { id: userId },
    include: {
      kayitlar: {
        include: {
          kurs: {
            include: {
              dersler: true,
              ogretmen: true,
            },
          },
        },
      },
      sertifikalar: true,
      ilerlemeler: { where: { izlendi: true } },
    },
  });

  if (!ogrenci) return null;

  const toplamIzlenen = ogrenci.ilerlemeler.length;
  const toplamSertifika = ogrenci.sertifikalar.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Karşılama */}
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-gray-900">
          Hoşgeldin, {ogrenci.adSoyad.split(" ")[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          {PROGRAM_ETIKETLERI[ogrenci.program]} · {ogrenci.ogrenciNo}
        </p>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Kayıtlı ders</p>
          <p className="text-2xl font-medium text-gray-900">{ogrenci.kayitlar.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Tamamlanan video</p>
          <p className="text-2xl font-medium text-gray-900">{toplamIzlenen}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs text-gray-500 mb-1">Sertifika</p>
          <p className="text-2xl font-medium text-gray-900">{toplamSertifika}</p>
        </div>
      </div>

      {/* Devam eden dersler */}
      <h2 className="text-base font-medium text-gray-900 mb-4">Devam eden dersler</h2>
      {ogrenci.kayitlar.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <p className="text-gray-500 text-sm">Henüz hiçbir derse kayıt olmadın.</p>
          <Link href="/bolumler" className="mt-3 inline-block text-sm text-[#1D9E75] hover:underline">
            Derslere göz at →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {ogrenci.kayitlar.map((kayit) => {
            const toplamDers = kayit.kurs.dersler.length;
            const izlenen = ogrenci.ilerlemeler.filter((i) =>
              kayit.kurs.dersler.some((d) => d.id === i.dersId)
            ).length;
            const yuzde = toplamDers > 0 ? Math.round((izlenen / toplamDers) * 100) : 0;
            const tamamlandi = yuzde === 100;

            return (
              <Link
                key={kayit.id}
                href={`/ders/${kayit.kurs.dersler[0]?.id}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#1D9E75] transition-colors"
              >
                <div className="h-24 bg-[#E1F5EE] flex items-center justify-center text-3xl">
                  💻
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">{kayit.kurs.baslik}</h3>
                  <p className="text-xs text-gray-500 mb-3">
                    {kayit.kurs.ogretmen.unvan} {kayit.kurs.ogretmen.adSoyad} · {toplamDers} ders
                  </p>
                  <div className="h-1 bg-gray-100 rounded-full mb-1.5">
                    <div
                      className="h-1 bg-[#1D9E75] rounded-full"
                      style={{ width: `${yuzde}%` }}
                    />
                  </div>
                  {tamamlandi ? (
                    <span className="text-xs bg-[#E1F5EE] text-[#0F6E56] px-2 py-0.5 rounded-full">
                      ✓ Tamamlandı
                    </span>
                  ) : (
                    <p className="text-xs text-gray-500">%{yuzde} tamamlandı</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
