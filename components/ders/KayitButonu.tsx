"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function KayitButonu({ kursId, kayitli }: { kursId: string; kayitli: boolean }) {
  const router = useRouter();
  const [yukleniyor, setYukleniyor] = useState(false);
  const [durum, setDurum] = useState(kayitli);

  async function kayitOl() {
    setYukleniyor(true);
    await fetch("/api/dersler/" + kursId, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kursId }),
    });
    setDurum(true);
    setYukleniyor(false);
    router.refresh();
  }

  if (durum) {
    return (
      <span className="inline-block text-xs bg-[#E1F5EE] text-[#0F6E56] px-3 py-1.5 rounded-lg">
        ✓ Kayıtlısın
      </span>
    );
  }

  return (
    <button
      onClick={kayitOl}
      disabled={yukleniyor}
      className="text-xs bg-[#1D9E75] text-white px-3 py-1.5 rounded-lg hover:bg-[#0F6E56] transition-colors disabled:opacity-60"
    >
      {yukleniyor ? "Kaydediliyor..." : "Kayıt ol"}
    </button>
  );
}
