"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PROGRAMLAR = [
  { value: "BILGISAYAR_TEKNOLOJILERI", label: "Bilgisayar Teknolojileri" },
  { value: "MUHASEBE_VERGI", label: "Muhasebe & Vergi" },
  { value: "ELEKTRIK_ELEKTRONIK", label: "Elektrik & Elektronik" },
  { value: "TURIZM_OTELCILIK", label: "Turizm & Otelcilik" },
];

export default function IlkGirisPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    ogrenciNo: "",
    tcKimlik: "",
    program: "BILGISAYAR_TEKNOLOJILERI",
    yeniSifre: "",
    sifreTekrar: "",
  });
  const [hata, setHata] = useState("");
  const [basari, setBasari] = useState(false);
  const [yukleniyor, setYukleniyor] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setHata("");

    if (form.yeniSifre.length < 8) {
      setHata("Şifre en az 8 karakter olmalı.");
      return;
    }
    if (form.yeniSifre !== form.sifreTekrar) {
      setHata("Şifreler eşleşmiyor.");
      return;
    }

    setYukleniyor(true);

    const res = await fetch("/api/ogrenci/dogrula", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setYukleniyor(false);

    if (!res.ok) {
      setHata(data.error || "Bir hata oluştu.");
    } else {
      setBasari(true);
      setTimeout(() => router.push("/login"), 2000);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-gray-900">
            MYO<span className="text-[#1D9E75]">ders</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">İlk giriş — şifre oluştur</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          {basari ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-[#E1F5EE] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <p className="text-gray-900 font-medium">Şifren oluşturuldu!</p>
              <p className="text-sm text-gray-500 mt-1">Giriş sayfasına yönlendiriliyorsun...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1.5">Öğrenci numarası</label>
                <input
                  type="text"
                  value={form.ogrenciNo}
                  onChange={(e) => setForm({ ...form, ogrenciNo: e.target.value })}
                  placeholder="2023104056"
                  maxLength={10}
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1.5">T.C. kimlik numarası</label>
                <input
                  type="text"
                  value={form.tcKimlik}
                  onChange={(e) => setForm({ ...form, tcKimlik: e.target.value })}
                  placeholder="12345678901"
                  maxLength={11}
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1.5">Program</label>
                <select
                  value={form.program}
                  onChange={(e) => setForm({ ...form, program: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white"
                >
                  {PROGRAMLAR.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1.5">Yeni şifre</label>
                <input
                  type="password"
                  value={form.yeniSifre}
                  onChange={(e) => setForm({ ...form, yeniSifre: e.target.value })}
                  placeholder="En az 8 karakter"
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1.5">Şifre tekrar</label>
                <input
                  type="password"
                  value={form.sifreTekrar}
                  onChange={(e) => setForm({ ...form, sifreTekrar: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              {hata && (
                <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{hata}</p>
              )}

              <button
                type="submit"
                disabled={yukleniyor}
                className="w-full py-2.5 bg-[#1D9E75] text-white rounded-lg text-sm font-medium hover:bg-[#0F6E56] transition-colors disabled:opacity-60"
              >
                {yukleniyor ? "Oluşturuluyor..." : "Şifre oluştur ve giriş yap"}
              </button>

              <a href="/login" className="block text-center text-sm text-gray-500 hover:text-gray-700">
                ← Giriş sayfasına dön
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
