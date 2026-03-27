import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SertifikaIndir from "@/components/sertifika/SertifikaIndir";

export default async function SertifikalarPage() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const ogrenci = await prisma.ogrenci.findUnique({
    where: { id: userId },
    include: {
      sertifikalar: {
        include: { kurs: { include: { ogretmen: true } } },
        orderBy: { verildiAt: "desc" },
      },
      kayitlar: {
        include: {
          kurs: {
            include: {
              dersler: true,
              sertifikalar: { where: { ogrenciId: userId } },
            },
          },
        },
      },
      ilerlemeler: { where: { izlendi: true } },
    },
  });

  if (!ogrenci) return null;

  // Tamamlanmamış ama kayıtlı kurslar
  const bekleyenKurslar = ogrenci.kayitlar.filter((k) => {
    const sertifikavar = k.kurs.sertifikalar.length > 0;
    return !sertifikavar;
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-gray-900 mb-2">Sertifikalarım</h1>
      <p className="text-sm text-gray-500 mb-8">
        Tamamladığın dersler için otomatik olarak sertifika oluşturulur.
      </p>

      {ogrenci.sertifikalar.length > 0 && (
        <div className="space-y-3 mb-8">
          {ogrenci.sertifikalar.map((sert) => (
            <div
              key={sert.id}
              className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#E1F5EE] flex items-center justify-center text-xl flex-shrink-0">
                🏆
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-900">{sert.kurs.baslik}</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {sert.kurs.ogretmen.unvan} {sert.kurs.ogretmen.adSoyad} ·{" "}
                  {new Date(sert.verildiAt).toLocaleDateString("tr-TR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <SertifikaIndir
                ogrenciAdi={ogrenci.adSoyad}
                kursAdi={sert.kurs.baslik}
                ogretmenAdi={`${sert.kurs.ogretmen.unvan} ${sert.kurs.ogretmen.adSoyad}`}
                tarih={sert.verildiAt.toISOString()}
              />
            </div>
          ))}
        </div>
      )}

      {bekleyenKurslar.length > 0 && (
        <>
          <h2 className="text-sm font-medium text-gray-700 mb-3">Devam eden dersler</h2>
          <div className="space-y-2">
            {bekleyenKurslar.map((kayit) => {
              const toplamDers = kayit.kurs.dersler.length;
              const izlenen = ogrenci.ilerlemeler.filter((i) =>
                kayit.kurs.dersler.some((d) => d.id === i.dersId)
              ).length;
              const yuzde = toplamDers > 0 ? Math.round((izlenen / toplamDers) * 100) : 0;

              return (
                <div
                  key={kayit.id}
                  className="bg-gray-50 rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-700">{kayit.kurs.baslik}</p>
                    <span className="text-xs text-gray-400">%{yuzde}</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full">
                    <div
                      className="h-1.5 bg-[#1D9E75] rounded-full"
                      style={{ width: `${yuzde}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Dersi tamamlayınca sertifikan otomatik oluşturulacak.
                  </p>
                </div>
              );
            })}
          </div>
        </>
      )}

      {ogrenci.sertifikalar.length === 0 && bekleyenKurslar.length === 0 && (
        <div className="text-center py-16 text-gray-400 text-sm">
          Henüz hiçbir derse kayıt olmadın.
        </div>
      )}
    </div>
  );
}
