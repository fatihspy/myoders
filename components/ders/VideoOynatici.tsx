"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  dersId: string;
  videoUrl: string;
  sonrakiDersId?: string;
}

export default function VideoOynatici({ dersId, videoUrl, sonrakiDersId }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const [tamamlandi, setTamamlandi] = useState(false);
  const [sertifikaAciklama, setSertifikaAciklama] = useState(false);

  async function handleBitis() {
    if (tamamlandi) return;
    setTamamlandi(true);

    const res = await fetch("/api/ilerleme", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dersId }),
    });

    const data = await res.json();

    if (data.sertifikaVerildi) {
      setSertifikaAciklama(true);
    } else if (sonrakiDersId) {
      setTimeout(() => router.push(`/ders/${sonrakiDersId}`), 1500);
    }

    router.refresh();
  }

  return (
    <div className="relative">
      <div className="bg-black rounded-xl overflow-hidden aspect-video">
        <video
          ref={videoRef}
          src={videoUrl}
          controls
          className="w-full h-full"
          onEnded={handleBitis}
        />
      </div>

      {tamamlandi && !sertifikaAciklama && (
        <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
          <div className="bg-white rounded-xl px-6 py-5 text-center">
            <p className="text-[#0F6E56] font-medium text-sm">✓ Ders tamamlandı!</p>
            {sonrakiDersId && (
              <p className="text-gray-400 text-xs mt-1">Sonraki derse geçiliyor...</p>
            )}
          </div>
        </div>
      )}

      {sertifikaAciklama && (
        <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
          <div className="bg-white rounded-xl px-8 py-6 text-center max-w-sm">
            <div className="text-3xl mb-3">🏆</div>
            <h3 className="font-medium text-gray-900 mb-1">Tebrikler!</h3>
            <p className="text-sm text-gray-500 mb-4">
              Kursu tamamladın. Sertifikan hazırlandı!
            </p>
            <a
              href="/sertifikalar"
              className="block w-full py-2 bg-[#1D9E75] text-white rounded-lg text-sm hover:bg-[#0F6E56] transition-colors"
            >
              Sertifikamı gör →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
