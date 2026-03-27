import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { PROGRAM_ETIKETLERI } from "@/lib/sabitler";

export default async function DerslerimPage() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const kayitlar = await prisma.kayit.findMany({
    where: { ogrenciId: userId },
    include: {
      kurs: {
        include: {
          ogretmen: true,
          dersler: { orderBy: { sira: "asc" } },
          sertifikalar: { where: { ogrenciId: userId } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const ilerlemeler = await prisma.ilerleme.findMany({
    where: { ogrenciId: userId, izlendi: true },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-gray-900 mb-2">Derslerim</h1>
      <p className="text-sm text-gray-500 mb-8">
        {kayitlar.length} derse kayıtlısın.
      </p>

      {kayitlar.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-400 text-sm mb-3">Henüz hiçbir derse kayıt olmadın.</p>
          <Link href="/bolumler" className="text-sm text-[#1D9E75] hover:underline">
            Derslere göz at →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {kayitlar.map((kayit) => {
            const toplamDers = kayit.kurs.dersler.length;
            const izlenen = ilerlemeler.filter((i) =>
              kayit.kurs.dersler.some((d) => d.id === i.dersId)
            ).length;
            const yuzde = toplamDers > 0 ? Math.round((izlenen / toplamDers) * 100) : 0;
            const tamamlandi = yuzde === 100;
            const ilkDersId = kayit.kurs.dersler[0]?.id;

            return (
              <div
                key={kayit.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <div className="h-28 bg-[#E1F5EE] flex items-center justify-center text-4xl">
                  💻
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-medium text-gray-900">{kayit.kurs.baslik}</h3>
                    {tamamlandi && (
                      <span className="text-xs bg-[#E1F5EE] text-[#0F6E56] px-2 py-0.5 rounded-full ml-2 flex-shrink-0">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mb-1">
                    {kayit.kurs.ogretmen.unvan} {kayit.kurs.ogretmen.adSoyad}
                  </p>
                  <p className="text-xs text-gray-400 mb-3">
                    {PROGRAM_ETIKETLERI[kayit.kurs.program]} · {toplamDers} ders
                  </p>
                  <div className="h-1.5 bg-gray-100 rounded-full mb-1.5">
                    <div
                      className="h-1.5 bg-[#1D9E75] rounded-full transition-all"
                      style={{ width: `${yuzde}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-400">%{yuzde} tamamlandı</span>
                    {ilkDersId && (
                      <Link
                        href={`/ders/${ilkDersId}`}
                        className="text-xs text-[#1D9E75] hover:underline"
                      >
                        {tamamlandi ? "Tekrar izle" : "Devam et"} →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
