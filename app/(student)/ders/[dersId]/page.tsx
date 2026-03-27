import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import VideoOynatici from "@/components/ders/VideoOynatici";
import DersListesi from "@/components/ders/DersListesi";

export default async function DersPage({
  params,
}: {
  params: { dersId: string };
}) {
  const session = await getServerSession(authOptions);
  const userId = (session!.user as any).id;

  const ders = await prisma.ders.findUnique({
    where: { id: params.dersId },
    include: {
      kurs: {
        include: {
          ogretmen: true,
          dersler: { orderBy: { sira: "asc" } },
          kayitlar: { where: { ogrenciId: userId } },
        },
      },
    },
  });

  if (!ders) notFound();

  // Kayıtlı mı kontrol et
  if (ders.kurs.kayitlar.length === 0) {
    redirect("/bolumler");
  }

  // İlerleme bilgisi
  const ilerlemeler = await prisma.ilerleme.findMany({
    where: { ogrenciId: userId, ders: { kursId: ders.kursId } },
  });

  const sonrakiDers = ders.kurs.dersler.find((d) => d.sira === ders.sira + 1);
  const oncekiDers = ders.kurs.dersler.find((d) => d.sira === ders.sira - 1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid grid-cols-[1fr_300px] gap-6">
        {/* Sol — Video */}
        <div>
          <VideoOynatici
            dersId={ders.id}
            videoUrl={ders.videoUrl}
            sonrakiDersId={sonrakiDers?.id}
          />
          <div className="mt-4">
            <h1 className="text-lg font-medium text-gray-900">{ders.baslik}</h1>
            <p className="text-sm text-gray-500 mt-1">
              {ders.kurs.ogretmen.unvan} {ders.kurs.ogretmen.adSoyad} · Ders{" "}
              {ders.sira}/{ders.kurs.dersler.length} · {ders.sure} dakika
            </p>
          </div>
          <div className="flex gap-3 mt-4">
            {oncekiDers && (
              <a
                href={`/ders/${oncekiDers.id}`}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                ← Önceki ders
              </a>
            )}
            {sonrakiDers && (
              <a
                href={`/ders/${sonrakiDers.id}`}
                className="px-4 py-2 bg-[#1D9E75] text-white rounded-lg text-sm hover:bg-[#0F6E56] transition-colors"
              >
                Sonraki ders →
              </a>
            )}
          </div>
        </div>

        {/* Sağ — Ders listesi */}
        <DersListesi
          dersler={ders.kurs.dersler}
          aktifDersId={ders.id}
          ilerlemeler={ilerlemeler}
          kursBaslik={ders.kurs.baslik}
        />
      </div>
    </div>
  );
}
