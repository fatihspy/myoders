import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { PROGRAM_ETIKETLERI } from "@/lib/sabitler";

export default async function OgretmenDerslerim() {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const kurslar = await prisma.kurs.findMany({
    where: { ogretmenId: userId },
    include: {
      dersler: { orderBy: { sira: "asc" } },
      kayitlar: true,
      sertifikalar: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-medium text-gray-900">Kurslarım</h1>
        <Link
          href="/ogretmen/yukle"
          className="px-4 py-2 bg-[#1D9E75] text-white rounded-lg text-sm hover:bg-[#0F6E56] transition-colors"
        >
          + Yeni kurs
        </Link>
      </div>

      {kurslar.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-500 text-sm mb-3">Henüz kurs oluşturmadın.</p>
          <Link href="/ogretmen/yukle" className="text-sm text-[#1D9E75] hover:underline">
            İlk kursunu oluştur →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {kurslar.map((kurs) => (
            <div
              key={kurs.id}
              className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E1F5EE] flex items-center justify-center text-xl flex-shrink-0">
                💻
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-medium text-gray-900">{kurs.baslik}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      kurs.yayinda
                        ? "bg-[#E1F5EE] text-[#0F6E56]"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {kurs.yayinda ? "Yayında" : "Taslak"}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {PROGRAM_ETIKETLERI[kurs.program]} · {kurs.dersler.length} ders ·{" "}
                  {kurs.kayitlar.length} öğrenci · {kurs.sertifikalar.length} sertifika
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/ogretmen/yukle?kursId=${kurs.id}`}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Düzenle
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
