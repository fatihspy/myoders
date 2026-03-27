import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PROGRAM_ETIKETLERI, PROGRAM_IKONLARI } from "@/lib/sabitler";
import { Program } from "@prisma/client";
import KayitButonu from "@/components/ders/KayitButonu";

export default async function BolumlerPage() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const kurslar = await prisma.kurs.findMany({
    where: { yayinda: true },
    include: {
      ogretmen: true,
      dersler: true,
      kayitlar: { where: { ogrenciId: userId } },
    },
    orderBy: { createdAt: "desc" },
  });

  const programlar = Object.values(Program);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-gray-900 mb-2">MYO Programları</h1>
      <p className="text-sm text-gray-500 mb-8">Tüm programlardaki derslere göz at ve kayıt ol.</p>

      {programlar.map((program) => {
        const programKurslari = kurslar.filter((k) => k.program === program);
        if (programKurslari.length === 0) return null;

        return (
          <div key={program} className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">{PROGRAM_IKONLARI[program]}</span>
              <h2 className="text-base font-medium text-gray-900">{PROGRAM_ETIKETLERI[program]}</h2>
              <span className="text-xs text-gray-400 ml-1">{programKurslari.length} kurs</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {programKurslari.map((kurs) => {
                const kayitli = kurs.kayitlar.length > 0;
                return (
                  <div
                    key={kurs.id}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <div className="h-24 bg-[#E1F5EE] flex items-center justify-center text-3xl">
                      {PROGRAM_IKONLARI[program]}
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-gray-900 mb-1">{kurs.baslik}</h3>
                      <p className="text-xs text-gray-500 mb-1">
                        {kurs.ogretmen.unvan} {kurs.ogretmen.adSoyad}
                      </p>
                      <p className="text-xs text-gray-400 mb-3">{kurs.dersler.length} ders</p>
                      {kurs.aciklama && (
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{kurs.aciklama}</p>
                      )}
                      <KayitButonu kursId={kurs.id} kayitli={kayitli} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
