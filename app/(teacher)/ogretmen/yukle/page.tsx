"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PROGRAMLAR = [
  { value: "BILGISAYAR_TEKNOLOJILERI", label: "Bilgisayar Teknolojileri" },
  { value: "MUHASEBE_VERGI", label: "Muhasebe & Vergi" },
  { value: "ELEKTRIK_ELEKTRONIK", label: "Elektrik & Elektronik" },
  { value: "TURIZM_OTELCILIK", label: "Turizm & Otelcilik" },
];

export default function YuklePage() {
  const router = useRouter();
  const [adim, setAdim] = useState<"kurs" | "ders">("kurs");
  const [kursId, setKursId] = useState<string | null>(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");
  const [basari, setBasari] = useState("");

  const [kursForm, setKursForm] = useState({
    baslik: "",
    aciklama: "",
    program: "BILGISAYAR_TEKNOLOJILERI",
  });

  const [dersForm, setDersForm] = useState({
    baslik: "",
    videoUrl: "",
    sure: "",
    sira: "",
  });

  async function kursOlustur(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    const res = await fetch("/api/dersler", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(kursForm),
    });

    const data = await res.json();
    setYukleniyor(false);

    if (!res.ok) {
      setHata(data.error || "Bir hata oluştu.");
    } else {
      setKursId(data.id);
      setAdim("ders");
      setBasari("Kurs oluşturuldu! Şimdi ders ekle.");
    }
  }

  async function dersEkle(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    const res = await fetch("/api/videolar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...dersForm, kursId }),
    });

    const data = await res.json();
    setYukleniyor(false);

    if (!res.ok) {
      setHata(data.error || "Bir hata oluştu.");
    } else {
      setBasari("Ders eklendi!");
      setDersForm({ baslik: "", videoUrl: "", sure: "", sira: "" });
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-gray-900 mb-2">Ders yükle</h1>
      <p className="text-sm text-gray-500 mb-8">Önce bir kurs oluştur, sonra video ekle.</p>

      {/* Adım göstergesi */}
      <div className="flex items-center gap-3 mb-8">
        <div className={`flex items-center gap-2 text-sm font-medium ${adim === "kurs" ? "text-[#1D9E75]" : "text-gray-400"}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${adim === "kurs" ? "bg-[#1D9E75] text-white" : kursId ? "bg-[#E1F5EE] text-[#0F6E56]" : "bg-gray-200 text-gray-500"}`}>
            {kursId ? "✓" : "1"}
          </span>
          Kurs bilgileri
        </div>
        <div className="flex-1 h-px bg-gray-200" />
        <div className={`flex items-center gap-2 text-sm font-medium ${adim === "ders" ? "text-[#1D9E75]" : "text-gray-400"}`}>
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${adim === "ders" ? "bg-[#1D9E75] text-white" : "bg-gray-200 text-gray-500"}`}>
            2
          </span>
          Ders ekle
        </div>
      </div>

      {basari && (
        <div className="bg-[#E1F5EE] text-[#0F6E56] px-4 py-3 rounded-lg text-sm mb-5">
          {basari}
        </div>
      )}
      {hata && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-5">{hata}</div>
      )}

      {/* Kurs formu */}
      {adim === "kurs" && (
        <form onSubmit={kursOlustur} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">Kurs adı</label>
            <input
              type="text"
              value={kursForm.baslik}
              onChange={(e) => setKursForm({ ...kursForm, baslik: e.target.value })}
              placeholder="Örn: Web Tasarımı"
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">Açıklama</label>
            <textarea
              value={kursForm.aciklama}
              onChange={(e) => setKursForm({ ...kursForm, aciklama: e.target.value })}
              placeholder="Kurs hakkında kısa bilgi..."
              rows={3}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm resize-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">Program</label>
            <select
              value={kursForm.program}
              onChange={(e) => setKursForm({ ...kursForm, program: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
            >
              {PROGRAMLAR.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={yukleniyor}
            className="w-full py-2.5 bg-[#1D9E75] text-white rounded-lg text-sm font-medium hover:bg-[#0F6E56] transition-colors disabled:opacity-60"
          >
            {yukleniyor ? "Oluşturuluyor..." : "Kursu oluştur →"}
          </button>
        </form>
      )}

      {/* Ders formu */}
      {adim === "ders" && (
        <form onSubmit={dersEkle} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">Ders başlığı</label>
            <input
              type="text"
              value={dersForm.baslik}
              onChange={(e) => setDersForm({ ...dersForm, baslik: e.target.value })}
              placeholder="Örn: Flexbox Layout"
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1.5">Video URL (Cloudinary)</label>
            <input
              type="url"
              value={dersForm.videoUrl}
              onChange={(e) => setDersForm({ ...dersForm, videoUrl: e.target.value })}
              placeholder="https://res.cloudinary.com/..."
              required
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            />
            <p className="text-xs text-gray-400 mt-1">Videoyu önce Cloudinary'e yükle, URL'i buraya yapıştır.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1.5">Süre (dakika)</label>
              <input
                type="number"
                value={dersForm.sure}
                onChange={(e) => setDersForm({ ...dersForm, sure: e.target.value })}
                placeholder="22"
                required
                min={1}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1.5">Sıra numarası</label>
              <input
                type="number"
                value={dersForm.sira}
                onChange={(e) => setDersForm({ ...dersForm, sira: e.target.value })}
                placeholder="1"
                required
                min={1}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={yukleniyor}
              className="flex-1 py-2.5 bg-[#1D9E75] text-white rounded-lg text-sm font-medium hover:bg-[#0F6E56] transition-colors disabled:opacity-60"
            >
              {yukleniyor ? "Ekleniyor..." : "Dersi ekle"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/ogretmen/derslerim")}
              className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Bitir
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
