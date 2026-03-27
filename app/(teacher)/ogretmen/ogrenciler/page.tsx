import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PROGRAM_ETIKETLERI } from "@/lib/sabitler";

export default async function OgrencilerPage() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const kurslar = await prisma.kurs.findMany({
    where: { ogretmenId: userId },
    include: {
      kayitlar: {
        include: {
          ogrenci: {
            include: {
              ilerlemeler: true,
              sertifikalar: { where: { kurs: { ogretmenId: userId } } },
            },
          },
        },
      },
      dersler: true,
    },
  });

  type OgrenciSatir = {
    ogrenciId: string;
    adSoyad: string;
    ogrenciNo: string;
    program: string;
    kursAdi: string;
    toplamDers: number;
    izlenen: number;
    sertifikaVaR: boolean;
  };

  const satirlar: OgrenciSatir[] = [];

  for (const kurs of kurslar) {
    for (const kayit of kurs.kayitlar) {
      const izlenen = kayit.ogrenci.ilerlemeler.filter((i) =>
        kurs.dersler.some((d) => d.id === i.dersId && i.izlendi)
      ).length;
      satirlar.push({
        ogrenciId: kayit.ogrenci.id,
        adSoyad: kayit.ogrenci.adSoyad,
        ogrenciNo: kayit.ogrenci.ogrenciNo,
        program: PROGRAM_ETIKETLERI[kayit.ogrenci.program],
        kursAdi: kurs.baslik,
        toplamDers: kurs.dersler.length,
        izlenen,
        sertifikaVaR: kayit.ogrenci.sertifikalar.some((s) => s.kursId === kurs.id),
      });
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-gray-900 mb-2">Öğrenciler</h1>
      <p className="text-sm text-gray-500 mb-8">Kurslarına kayıtlı öğrencilerin ilerlemesi.</p>

      {satirlar.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-sm text-gray-400">
          Henüz hiçbir öğrenci kayıt olmadı.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-[1fr_1fr_100px_100px] px-5 py-3 border-b border-gray-100 text-xs text-gray-500 font-medium">
            <span>Öğrenci</span>
            <span>Kurs</span>
            <span>İlerleme</span>
            <span>Sertifika</span>
          </div>
          {satirlar.map((s, i) => {
            const yuzde = s.toplamDers > 0 ? Math.round((s.izlenen / s.toplamDers) * 100) : 0;
            return (
              <div
                key={`${s.ogrenciId}-${s.kursAdi}`}
                className={`grid grid-cols-[1fr_1fr_100px_100px] px-5 py-3.5 items-center text-sm ${
                  i < satirlar.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div>
                  <p className="text-gray-900">{s.adSoyad}</p>
                  <p className="text-xs text-gray-400">{s.ogrenciNo}</p>
                </div>
                <p className="text-gray-600 text-sm">{s.kursAdi}</p>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
                      <div
                        className="h-1.5 bg-[#1D9E75] rounded-full"
                        style={{ width: `${yuzde}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-8">%{yuzde}</span>
                  </div>
                </div>
                <div>
                  {s.sertifikaVaR ? (
                    <span className="text-xs bg-[#E1F5EE] text-[#0F6E56] px-2 py-0.5 rounded-full">
                      Verildi
                    </span>
                  ) : (
                    <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
                      Bekliyor
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
