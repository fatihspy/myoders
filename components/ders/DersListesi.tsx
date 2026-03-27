import Link from "next/link";

interface Ders {
  id: string;
  baslik: string;
  sure: number;
  sira: number;
}

interface Ilerleme {
  dersId: string;
  izlendi: boolean;
}

interface Props {
  dersler: Ders[];
  aktifDersId: string;
  ilerlemeler: Ilerleme[];
  kursBaslik: string;
}

export default function DersListesi({ dersler, aktifDersId, ilerlemeler, kursBaslik }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden h-fit">
      <div className="px-4 py-3 border-b border-gray-100">
        <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">{kursBaslik}</p>
      </div>
      <div className="divide-y divide-gray-100">
        {dersler.map((ders) => {
          const izlendi = ilerlemeler.some((i) => i.dersId === ders.id && i.izlendi);
          const aktif = ders.id === aktifDersId;

          return (
            <Link
              key={ders.id}
              href={`/ders/${ders.id}`}
              className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                aktif
                  ? "bg-[#E1F5EE]"
                  : "hover:bg-gray-50"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                  izlendi
                    ? "bg-[#1D9E75] text-white"
                    : aktif
                    ? "bg-[#1D9E75] text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {izlendi ? "✓" : ders.sira}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm truncate ${
                    aktif ? "font-medium text-[#0F6E56]" : "text-gray-700"
                  }`}
                >
                  {ders.baslik}
                </p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{ders.sure}dk</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
